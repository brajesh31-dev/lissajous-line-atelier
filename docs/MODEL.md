# Trace model

point(i,s) for i0–240 samples t=2πi/240, x=240+150 sin(a*t+phase), y=150+ay sin(b*t); trace validates a,b∈1..4,phase∈0,45,90,135,ay∈50,75,100. Return 241 points and actual Euclidean endpoint distance. Integer coordinate cycles ensure closure up to floating-point precision. Probe selects exact index. Graphic units only; no physical or audio meaning.
