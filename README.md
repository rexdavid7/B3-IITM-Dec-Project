# NimbusDesk

**A support knowledge pipeline for the B3 IITM December project**

A P1 ticket has a first-response target of **4 business hours** for APAC Standard and **30 minutes** for EMEA Enterprise. A search for “P1 response time” can find both. NimbusDesk asks for the missing scope before choosing a policy, then shows the passages behind the answer.

[Open the evidence explorer](https://rexdavid7.github.io/B3-IITM-Dec-Project/) · [View the executed notebook](NimbusDesk/NimbusDesk.ipynb) · [Run in Colab](https://colab.research.google.com/github/rexdavid7/B3-IITM-Dec-Project/blob/main/NimbusDesk/NimbusDesk.ipynb)

[![Illustrated preview of the evidence explorer showing the 2026 account recovery rule. Open the interactive demo.](assets/demo.svg)](https://rexdavid7.github.io/B3-IITM-Dec-Project/)

The demo reads the saved Pinecone results. Search the 17 cases, expand a section or open the cited PDF page. No account or API key is needed. Use the notebook to run retrieval again.

## Try three cases

| Question | What to look for |
| --- | --- |
| [How long does recovery take?](https://rexdavid7.github.io/B3-IITM-Dec-Project/#1) | In 2026 the four-hour wait starts after identity verification. Opening a ticket does not start the clock. |
| [What does E03 mean?](https://rexdavid7.github.io/B3-IITM-Dec-Project/#10) | Expand section 3.1 to connect the authorization step on page one with the command on page two. |
| [What is our P1 response time?](https://rexdavid7.github.io/B3-IITM-Dec-Project/#15) | Compare the two agreements after the explorer asks for the year, region and plan. |

## Architecture

![Six PDFs enter local screening. One unverified memo is quarantined. Five approved files produce 14 sections and 18 indexed passages.](assets/architecture.svg)

The pipeline first checks the six synthetic PDFs for untrusted instructions. It compares the table layout of one approved agreement with LlamaParse and checks the metadata of all five approved documents with LlamaExtract. Original wording stays available for citation, while a separate search field normalizes selected terms.

MiniLM encodes each passage into a 384-dimensional vector. Pinecone applies the known scope before ranking passages by cosine similarity. A link back to the complete section restores conditions that cross a page boundary.

## Data flow

![The SyncBridge v2.1 question is filtered by scope. The retrieved E03 passage expands to include both pages of the procedure.](assets/data-flow.svg)

## Evaluation

All **17 recorded checks across 13 questions** passed. Fourteen cases returned scoped evidence. Two requests lacked an approved procedure and one needed clarification. The quarantined memo contributed zero vectors. These checks cover the supplied six-file training pack. They do not measure accuracy on unseen documents.

| Artifact | What it contains |
| --- | --- |
| [Run guide](NimbusDesk/README.md) | Colab and local setup, cloud switches and a map to the project brief |
| [Results table](NimbusDesk/results.md) | Filters, source pages and outcomes for every case |
| [Full retrieval records](NimbusDesk/retrieval_results.json) | Similarity scores, passages and expanded sections |
| [Question set](NimbusDesk/sample_questions.json) | Scope and required evidence for each case |
| [Quarantine record](NimbusDesk/quarantine.json) | Signals that excluded the unverified memo |

## Run the explorer locally

From the repository root, run `python -m http.server 8080 --bind 127.0.0.1` in a clean checkout and open [localhost:8080](http://127.0.0.1:8080/). The explorer uses only the files in this repository. The [notebook guide](NimbusDesk/README.md) explains how to regenerate its data.
