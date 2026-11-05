# GLEN architecture slides

Six 16:9 slides on the GLEN stack: the overall architecture, the deployments on NRP by namespace, the LLM proxy, dataset production, the text stack, and the benchmark with glen-in-a-box.

The slides are HTML pages. The site in `docs/` shows them live and links PNG (4800 × 2700) and vector PDF exports for use in a slideshow. It is served with GitHub Pages at https://boettiger-lab.github.io/slides-glen/.

## Building

The sources are in `html/`, one page per slide, sharing `fig.css` (GLEN brand tokens and hex graph paper) and `arrows.js`. Icons are Lucide (ISC license), fetched once into `html/icons/`.

```sh
pip install playwright && playwright install chromium
python3 html/build.py            # all slides, or name them: python3 html/build.py glen-llm-proxy
./sync-docs.sh                   # copy the built pages into docs/slides
```

`build.py` writes the PNG and PDF of each slide into `docs/`.
