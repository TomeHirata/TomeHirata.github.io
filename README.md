# Researcher website (draft)

Static website for GitHub Pages. No dependencies or hosting build step.
The checked-in HTML works without JavaScript. Design follows Academic Pages'
profile sidebar and text-first academic layout; this is original CSS, not an
installation or copy of the Academic Pages Jekyll theme.

## Content

Edit `profile.js`, then run `node build.mjs` from this directory. This generates
`index.html`. Edit the page structure and metadata in `build.mjs`.
The draft has a `noindex` meta tag; remove it in `build.mjs` and regenerate when
ready to publish. Published papers and preprints are listed separately.

## Preview

From this directory run `python3 -m http.server 8000`, then open
`http://localhost:8000`. Opening `index.html` directly also works.

## GitHub Pages

Copy **only this directory's contents**, including `.nojekyll`, into a separate
personal website repository, typically `<username>.github.io`.
In that repository's Settings → Pages, select “Deploy from a branch”, `main`,
and `/ (root)`. GitHub will report the resulting public URL.

Do not publish the parent research repository as website content.
Relative asset paths support both account sites and project sites.

## Content sources (checked 2026-11-30)

- Identity: https://github.com/TomeHirata and https://pypi.org/user/TomeHirata/
- Work, education, location, OSS: https://jp.linkedin.com/in/tomu-hirata
  (public search-index text was readable; direct page fetch returned HTTP 999).
- Current role corroboration: https://events.databricks.com/devconnect-tokyo-26
- NeurIPS 2025: https://arxiv.org/abs/2509.15594
- ICML 2025: https://proceedings.mlr.press/v267/byambadalai25a.html
- MMAsia 2021 workshop: https://www.mi.t.u-tokyo.ac.jp/en/publication/
  and https://doi.org/10.1145/3469877.3497692
- JOSS 2026: https://joss.theoj.org/papers/10.21105/joss.11047
- Preprint: https://arxiv.org/abs/2507.07738
- Preprint: https://arxiv.org/abs/2611.35570
- Software: https://github.com/CyberAgentAILab/python-dte-adjustment
- MLflow: https://github.com/mlflow/mlflow
- DSPy: https://github.com/stanfordnlp/dspy
- Omnigent: https://github.com/omnigent-ai/omnigent
- LDTE code: https://undara.github.io/research.html
- Japanese name: public SIGNATE Student Cup 2021 winner materials
  (https://competition-content.signate.jp/articles/winners-interview-sc2021fall-20220202).
- Layout reference: https://academicpages.github.io/

Research interests and the research paragraph summarize the published papers.
Google Scholar profile ID `_YmakVUAAAAJ` comes from the user's supplied citation
URL and is now linked in the sidebar. Citation counts are not included.
Unpublished files in the parent repository were not used as publication entries.
No portrait or email address has been assumed. Video recognition is omitted
only from About me; its 2021 publication is retained. The Indeed positions were
combined at the user's request.

The previously pending Scholar citation was resolved using the JOSS link
supplied by the user. Title, author order, year, volume, issue, and article
number were verified against the JOSS landing page. It was published on
16 October 2026 and is included under Publications, not Preprints.

Not yet deployed. Intended standalone repository: `TomeHirata.github.io`.

## Books and academic service

- ICLR 2027 Reviewer: supplied directly by the site owner.
- MLflow book, publisher metadata: https://gihyo.jp/book/2026/978-4-297-15573-5
- Omnigent volumes 1 and 2, publisher announcement:
  https://prtimes.jp/main/html/rd/p/000000784.000034873.html
- Omnigent volume 3, coauthor's publication announcement:
  https://qiita.com/taka_yayoi/items/7767dbdfb9234560de1a
- Volume 3 author/supervisor credits:
  https://www.yodobashi.com/product/100000086603493032/
- All four books were published in 2026. Book titles and credits retain their
  original Japanese; author and supervisor roles are listed separately.

## Publication status

The owner requested source upload only, with no website publication.
Keep the repository private and GitHub Pages disabled. Do not add a deployment
workflow or remove `noindex` until website publication is requested.
