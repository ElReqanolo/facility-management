# Vertont die Skripte aus podcast.js mit Piper (offline, zwei deutsche Stimmen) zu podcast/<id>.mp3.
# Ziel ist das Medien-Repo des Semesters, in dem das Fach liegt (Umgebungsvariable MEDIEN, z. B. ../semester-1-fm); danach dort committen.
# Einmalig: pip install piper-tts  ·  Stimmen (Ordner = 1. Argument, Standard: tools/stimmen, steht in .gitignore):
#   https://github.com/rhasspy/piper/releases/download/v0.0.2/voice-de-kerstin-low.tar.gz  (Lena)
#   https://github.com/rhasspy/piper/releases/download/v0.0.2/voice-de-thorsten-low.tar.gz (Tom)
# Aufruf: MEDIEN=../semester-1-fm python3 tools/tts.py [stimmen-ordner] [themen-id ...]   (ohne IDs: alle Folgen). Braucht ffmpeg.
import io, json, os, re, subprocess, sys, wave
from piper import PiperVoice

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..')

def voice(path):
    v = PiperVoice.load(path)
    orig = v.phonemize
    def ph(text):  # die alten v0.0.2-Stimmen kennen nur das fertige „ç“ (ich-Laut), neues espeak liefert c + Cedille
        out = []
        for sent in orig(text):
            r = []
            for p in sent:
                if p == '̧' and r and r[-1] == 'c': r[-1] = 'ç'
                else: r.append(p)
            out.append(r)
        return out
    v.phonemize = ph
    return v

def synth(v, text):
    b = io.BytesIO()
    with wave.open(b, 'wb') as w: v.synthesize_wav(text, w)
    b.seek(0)
    with wave.open(b) as w: return w.getframerate(), w.readframes(w.getnframes())

def render(script, voices, out):
    pcm, rate = b'', None
    for line in script.split('\n'):
        who, text = line.split(': ', 1)
        text = re.sub(r'\s+', ' ', text.replace('%', ' Prozent').replace('€', ' Euro'))
        r, d = synth(voices[who], text)
        rate = rate or r
        pcm += d + b'\0\0' * int(r * 0.35)  # kurze Pause beim Sprecherwechsel
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(rate), '-ac', '1', '-i', '-', '-b:a', '32k', out],
                   input=pcm, check=True)

if __name__ == '__main__':
    ziel = os.environ.get('MEDIEN') or sys.exit('MEDIEN fehlt: Ordner des Medien-Repos angeben, z. B. MEDIEN=../semester-1-fm python3 tools/tts.py')
    vdir = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'stimmen')
    src = open(os.path.join(ROOT, 'podcast.js'), encoding='utf-8').read()
    pod = json.loads(src[src.index('{'):src.rindex('}') + 1])
    voices = {'LENA': voice(os.path.join(vdir, 'de-kerstin-low.onnx')), 'TOM': voice(os.path.join(vdir, 'de-thorsten-low.onnx'))}
    for tid in sys.argv[2:] or pod:
        render(pod[tid], voices, os.path.join(ziel, 'podcast', tid + '.mp3'))
        print(tid, 'fertig', flush=True)
