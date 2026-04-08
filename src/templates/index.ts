export interface Template {
  id: string
  name: string
  description: string
  content: string
}

// ─────────────────────────────────────────────────────────────────────────────
//  TEMPLATE 1 — JAKE  (Jake Gutierrez style — most-used for FAANG/big-tech)
//  Single-column · Roboto · titlesec + titlerule · ATS ~98%
// ─────────────────────────────────────────────────────────────────────────────
const JAKE = `% ============================================================
%  JAKE-STYLE RESUME
%  Most-starred Overleaf template for Google / Meta / Amazon / Apple
%  ATS Score: ~98%  |  Single-column  |  Achievements-first
% ============================================================
\\documentclass[letterpaper,11pt]{article}

\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage[usenames,dvipsnames]{color}
\\usepackage{verbatim}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{fancyhdr}
\\usepackage[english]{babel}
\\usepackage{tabularx}
\\usepackage[T1]{fontenc}
\\input{glyphtounicode}
\\usepackage[sfdefault]{roboto}

\\pagestyle{fancy}
\\fancyhf{}
\\fancyfoot{}
\\renewcommand{\\headrulewidth}{0pt}
\\renewcommand{\\footrulewidth}{0pt}

\\addtolength{\\oddsidemargin}{-0.5in}
\\addtolength{\\evensidemargin}{-0.5in}
\\addtolength{\\textwidth}{1in}
\\addtolength{\\topmargin}{-.5in}
\\addtolength{\\textheight}{1.0in}

\\urlstyle{same}
\\raggedbottom
\\raggedright
\\setlength{\\tabcolsep}{0in}
\\pdfgentounicode=1

% Section formatting
\\titleformat{\\section}{
  \\vspace{-4pt}\\scshape\\raggedright\\large
}{}{0em}{}[\\color{black}\\titlerule \\vspace{-5pt}]

% ── Custom commands ───────────────────────────────────────
\\newcommand{\\resumeItem}[1]{\\item\\small{#1 \\vspace{-2pt}}}

\\newcommand{\\resumeSubheading}[4]{
  \\vspace{-2pt}\\item
  \\begin{tabular*}{0.97\\textwidth}[t]{l@{\\extracolsep{\\fill}}r}
    \\textbf{#1} & #2 \\\\
    \\textit{\\small#3} & \\textit{\\small #4} \\\\
  \\end{tabular*}\\vspace{-7pt}
}

\\newcommand{\\resumeProjectHeading}[2]{
  \\item
  \\begin{tabular*}{0.97\\textwidth}{l@{\\extracolsep{\\fill}}r}
    \\small#1 & #2 \\\\
  \\end{tabular*}\\vspace{-7pt}
}

\\renewcommand\\labelitemii{$\\bullet$}
\\newcommand{\\resumeSubHeadingListStart}{\\begin{itemize}[leftmargin=0.15in, label={}]}
\\newcommand{\\resumeSubHeadingListEnd}{\\end{itemize}}
\\newcommand{\\resumeItemListStart}{\\begin{itemize}}
\\newcommand{\\resumeItemListEnd}{\\end{itemize}\\vspace{-5pt}}

% ─────────────────────────────────────────────────────────
\\begin{document}

%---------- HEADING ----------
\\begin{center}
  {\\Huge \\scshape Alex Johnson} \\\\[4pt]
  \\small
  \\href{tel:+14155550100}{(415) 555-0100} $|$
  \\href{mailto:alex@email.com}{\\underline{alex@email.com}} $|$
  \\href{https://linkedin.com/in/alexjohnson}{\\underline{linkedin.com/in/alexjohnson}} $|$
  \\href{https://github.com/alexjohnson}{\\underline{github.com/alexjohnson}}
\\end{center}

%-----------EDUCATION-----------
\\section{Education}
\\resumeSubHeadingListStart
  \\resumeSubheading
    {Stanford University}{Stanford, CA}
    {M.S. in Computer Science, GPA 3.95/4.0}{Sep. 2022 -- Jun. 2024}
  \\resumeSubheading
    {UC Berkeley}{Berkeley, CA}
    {B.S. in EECS, GPA 3.90/4.0 $|$ Dean's List (all semesters)}{Sep. 2018 -- May 2022}
\\resumeSubHeadingListEnd

%-----------EXPERIENCE-----------
\\section{Experience}
\\resumeSubHeadingListStart

  \\resumeSubheading
    {Google}{Mountain View, CA}
    {Software Engineer L4 --- Core Infrastructure}{Jun. 2024 -- Present}
  \\resumeItemListStart
    \\resumeItem{Redesigned distributed caching layer (Go, Bigtable) serving 2.1B daily requests; cut p99 latency 34\\%}
    \\resumeItem{Led migration of 40+ microservices from Borg to Kubernetes, reducing operational overhead by 28\\%}
    \\resumeItem{Built real-time anomaly detection pipeline (Pub/Sub, BigQuery, TensorFlow) catching 99.7\\% of SLA breaches}
    \\resumeItem{Mentored 3 junior engineers; delivered 2 internal tech talks on distributed systems to 600+ employees}
  \\resumeItemListEnd

  \\resumeSubheading
    {Meta}{Menlo Park, CA}
    {Software Engineer Intern --- Ads Infrastructure}{May 2023 -- Aug. 2023}
  \\resumeItemListStart
    \\resumeItem{Built feature-flag evaluation service (C++, Thrift) at 500K RPS with sub-1 ms p50; replaced legacy PHP system}
    \\resumeItem{Reduced ad-targeting pipeline cold-start time 41\\% via lazy-loading of user preference graphs into L2 cache}
    \\resumeItem{Shipped A/B test framework changes improving ads relevance score 2.3\\% across 10M users (\\$4M ARR impact)}
  \\resumeItemListEnd

  \\resumeSubheading
    {Amazon Web Services}{Seattle, WA}
    {SDE Intern --- EC2 Spot}{May 2022 -- Aug. 2022}
  \\resumeItemListStart
    \\resumeItem{Built EC2 spot interruption predictor (Python, SageMaker) with 87\\% accuracy and 2-minute advance warning}
    \\resumeItem{Integrated predictions into placement scheduler, saving customers \\$1.2M/month in avoidable compute costs}
  \\resumeItemListEnd

\\resumeSubHeadingListEnd

%-----------PROJECTS-----------
\\section{Projects}
\\resumeSubHeadingListStart

  \\resumeProjectHeading
    {\\textbf{Raft Consensus Engine} $|$ \\emph{Go, gRPC, LevelDB, Jepsen}}{2024}
  \\resumeItemListStart
    \\resumeItem{Full Raft implementation: leader election, log replication, membership changes, snapshotting; 98K writes/sec}
    \\resumeItem{100\\% pass rate across 10K Jepsen fault-injection tests; linearizability verified under network partitions}
  \\resumeItemListEnd

  \\resumeProjectHeading
    {\\textbf{LLM Inference Engine} $|$ \\emph{CUDA C++, Python, PyTorch, Triton}}{2023}
  \\resumeItemListStart
    \\resumeItem{Fused multi-head attention + FFN CUDA kernels; 2.4$\\times$ lower LLaMA-7B latency vs.\\ HuggingFace baseline}
    \\resumeItem{Open-sourced on GitHub (800+ stars); kernels adopted by 3 inference frameworks including vLLM contributors}
  \\resumeItemListEnd

\\resumeSubHeadingListEnd

%-----------TECHNICAL SKILLS-----------
\\section{Technical Skills}
\\begin{itemize}[leftmargin=0.15in, label={}]
  \\small{\\item{
    \\textbf{Languages:} Go, C++, Python, Rust, Java, TypeScript, SQL \\\\
    \\textbf{Systems \\& Infra:} Distributed Systems, Kubernetes, Kafka, Bigtable, Linux kernel \\\\
    \\textbf{ML / Data:} PyTorch, TensorFlow, CUDA, SageMaker, Spark, BigQuery \\\\
    \\textbf{Tools:} Git, Bazel, Terraform, Prometheus, Grafana, GCP, AWS, Docker
  }}
\\end{itemize}

\\end{document}`

// ─────────────────────────────────────────────────────────────────────────────
//  TEMPLATE 2 — MODERN PRO  (Navy blue accents · clean two-line header)
//  Used by ML Engineers, senior SWEs at Apple, Netflix, Stripe
// ─────────────────────────────────────────────────────────────────────────────
const MODERN = `% ============================================================
%  MODERN PRO RESUME
%  Navy-blue accents · Elegant header · Senior SWE / ML Engineer
%  Popular at Apple, Netflix, Stripe, OpenAI
% ============================================================
\\documentclass[letterpaper,11pt]{article}

\\usepackage[top=0.55in, bottom=0.6in, left=0.7in, right=0.7in]{geometry}
\\usepackage[hidelinks]{hyperref}
\\usepackage[dvipsnames]{xcolor}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage{tabularx}
\\usepackage[T1]{fontenc}
\\usepackage[sfdefault]{roboto}
\\usepackage{parskip}

\\definecolor{navy}{RGB}{26, 58, 110}
\\definecolor{steel}{RGB}{74, 85, 104}
\\definecolor{muted}{RGB}{107, 114, 128}

\\pagestyle{empty}
\\raggedbottom
\\raggedright
\\setlength{\\tabcolsep}{0in}
\\setlength{\\parskip}{0pt}

% Section headers with navy rule
\\titleformat{\\section}[block]
  {\\vspace{5pt}\\bfseries\\large\\color{navy}}
  {}{0em}{}[{\\color{navy}\\vspace{1pt}\\hrule\\vspace{4pt}}]

% Job entry
\\newcommand{\\entry}[4]{%
  \\begin{tabular*}{\\textwidth}[t]{l@{\\extracolsep{\\fill}}r}
    \\textbf{#1} & {\\small\\color{steel}#2} \\\\
    \\textit{\\small\\color{steel}#3} & {\\small\\color{muted}#4} \\\\
  \\end{tabular*}\\vspace{-5pt}%
}

% Project entry
\\newcommand{\\proj}[3]{%
  \\begin{tabular*}{\\textwidth}{l@{\\extracolsep{\\fill}}r}
    \\textbf{#1} {\\small\\color{steel}#2} & {\\small\\color{muted}#3} \\\\
  \\end{tabular*}\\vspace{-5pt}%
}

\\newenvironment{bullets}{%
  \\begin{itemize}[leftmargin=*,nosep,topsep=4pt,label={\\small\\color{navy}$\\bullet$}]
  \\small
}{\\end{itemize}\\vspace{3pt}}

\\begin{document}

% ── HEADER ────────────────────────────────────────────────
\\begin{center}
  {\\Huge\\bfseries\\color{navy} Sarah Chen}\\\\[5pt]
  {\\small
    \\href{mailto:sarah.chen@email.com}{sarah.chen@email.com}
    ~{\\color{muted}$\\cdot$}~
    \\href{https://linkedin.com/in/sarahchen}{linkedin.com/in/sarahchen}
    ~{\\color{muted}$\\cdot$}~
    \\href{https://github.com/sarahchen}{github.com/sarahchen}
    ~{\\color{muted}$\\cdot$}~
    \\href{https://sarahchen.dev}{sarahchen.dev}
    ~{\\color{muted}$\\cdot$}~
    New York, NY
  }
\\end{center}

% ── EXPERIENCE ────────────────────────────────────────────
\\section{Experience}

\\entry{Apple}{Cupertino, CA}{Staff Machine Learning Engineer}{Sep. 2022 -- Present}
\\begin{bullets}
  \\item Led on-device ML inference framework powering Siri; 3$\\times$ faster cold-start on iPhone 15 vs.\\ prior generation
  \\item Designed INT4/INT8 quantization pipeline reducing model footprint 78\\% with $<$0.3\\% accuracy degradation
  \\item Shipped Neural Engine scheduler adopted across iOS, watchOS, macOS (800M+ active devices)
  \\item Grew team from 4 to 11 engineers; set ML platform roadmap reviewed quarterly by VP of AI/ML
\\end{bullets}

\\vspace{3pt}
\\entry{Netflix}{Los Gatos, CA}{Senior Software Engineer, Recommendations}{Jun. 2020 -- Sep. 2022}
\\begin{bullets}
  \\item Re-architected two-tower retrieval model; lifted play-rate 4.7\\% (\\$380M ARR impact per internal estimate)
  \\item Built streaming feature pipeline (Flink, Kafka, Cassandra) reducing feature staleness from 24h to 45 seconds
  \\item Open-sourced \\textit{Metaflow-extensions} for ML experiment tracking; 2K+ GitHub stars, used at 60+ companies
\\end{bullets}

\\vspace{3pt}
\\entry{Stripe}{San Francisco, CA}{Software Engineer --- ML Platform}{Jul. 2018 -- Jun. 2020}
\\begin{bullets}
  \\item Built fraud-detection feature store serving 1,200+ features to 40+ models in real-time ($<$5 ms SLA)
  \\item Reduced false-positive rate 18\\% via online-learning framework updating models on 15-min rolling windows
  \\item Designed self-serve A/B testing SDK (Python, Go) adopted by 30+ ML and product teams within Q1
\\end{bullets}

% ── PROJECTS ──────────────────────────────────────────────
\\section{Projects}

\\proj{Tensor Compiler}{$|$ \\emph{MLIR, C++, Python, LLVM}}{2023}
\\begin{bullets}
  \\item Graph-level compiler from PyTorch/JAX IR to hardware kernels; 1.8$\\times$ speedup on M-series vs.\\ XLA on 7/10 benchmarks
  \\item Implements operator fusion, memory planning, auto-vectorisation; presented at LLVM Dev Meeting 2023
\\end{bullets}

\\vspace{3pt}
\\proj{FeatureHub}{$|$ \\emph{Go, gRPC, Redis, PostgreSQL, React}}{2022}
\\begin{bullets}
  \\item Real-time feature store with point-in-time correct joins; sub-3 ms p99 at 200K reads/sec sustained
  \\item Adopted by 2 Series-B startups handling \\$12M/month in transactions with zero data-leakage incidents
\\end{bullets}

% ── EDUCATION ─────────────────────────────────────────────
\\section{Education}

\\entry{Carnegie Mellon University}{Pittsburgh, PA}{M.S. in Machine Learning, GPA 4.0/4.0}{2016 -- 2018}
\\vspace{5pt}
\\entry{MIT}{Cambridge, MA}{B.S. in Mathematics with Computer Science, Phi Beta Kappa}{2012 -- 2016}

% ── SKILLS ────────────────────────────────────────────────
\\section{Technical Skills}
\\begin{itemize}[leftmargin=0pt, label={}]
  \\small\\item{
    \\textbf{Languages:} Python, Go, C++, Swift, SQL, Scala \\quad
    \\textbf{ML:} PyTorch, JAX, TensorFlow, CUDA, CoreML, MLIR \\\\
    \\textbf{Infra:} Kubernetes, Kafka, Flink, Cassandra, Redis, Spark, Terraform, AWS, GCP \\\\
    \\textbf{Concepts:} Distributed Systems, Model Optimization, Feature Stores, A/B Testing, On-Device ML
  }
\\end{itemize}

\\end{document}`

// ─────────────────────────────────────────────────────────────────────────────
//  TEMPLATE 3 — MINIMAL EXECUTIVE  (Clean · no color · senior / executive)
//  Works for Principal Engineers, Engineering Managers, Staff+ roles
// ─────────────────────────────────────────────────────────────────────────────
const MINIMAL = `% ============================================================
%  MINIMAL EXECUTIVE RESUME
%  Zero color · generous whitespace · top choice for senior roles
%  Principal Engineer / Staff Engineer / Engineering Manager
% ============================================================
\\documentclass[letterpaper,11pt]{article}

\\usepackage[top=0.75in, bottom=0.75in, left=0.85in, right=0.85in]{geometry}
\\usepackage[hidelinks]{hyperref}
\\usepackage{enumitem}
\\usepackage{tabularx}
\\usepackage[T1]{fontenc}
\\usepackage{parskip}

\\setlength{\\parskip}{0pt}
\\pagestyle{empty}
\\raggedbottom
\\raggedright

% Section formatting — simple bold + rule
\\newcommand{\\rsection}[1]{%
  \\vspace{10pt}
  {\\large\\bfseries #1}
  \\vspace{3pt}\\hrule\\vspace{6pt}%
}

% Company / role entry
\\newcommand{\\xentry}[4]{%
  \\begin{tabular*}{\\textwidth}[t]{l@{\\extracolsep{\\fill}}r}
    \\textbf{#1} & {\\small #2} \\\\
    \\textit{\\small #3} & {\\small #4} \\\\
  \\end{tabular*}\\vspace{-4pt}%
}

% Project entry
\\newcommand{\\xproj}[3]{%
  \\begin{tabular*}{\\textwidth}{l@{\\extracolsep{\\fill}}r}
    \\textbf{#1} {\\small #2} & {\\small #3} \\\\
  \\end{tabular*}\\vspace{-4pt}%
}

\\newenvironment{xlist}{%
  \\begin{itemize}[leftmargin=1.2em, nosep, topsep=4pt]
  \\small
}{\\end{itemize}\\vspace{4pt}}

\\begin{document}

% ── HEADER ────────────────────────────────────────────────
\\begin{center}
  {\\huge\\bfseries James Wilson}\\\\[6pt]
  {\\small
    \\href{mailto:james.wilson@email.com}{james.wilson@email.com}
    \\quad$|$\\quad
    \\href{https://linkedin.com/in/jameswilson}{linkedin.com/in/jameswilson}
    \\quad$|$\\quad
    \\href{https://github.com/jameswilson}{github.com/jameswilson}
    \\quad$|$\\quad
    Austin, TX
  }
\\end{center}

% ── SUMMARY ───────────────────────────────────────────────
\\rsection{Summary}
{\\small
  Principal engineer with 12+ years building large-scale distributed systems at Google, Microsoft,
  and two acquired startups. Deep expertise in consensus protocols, storage engines, and
  high-throughput data pipelines. Track record of leading 10--30 engineer orgs from 0-to-1 and
  delivering multi-hundred-million-dollar infrastructure improvements.
}

% ── EXPERIENCE ────────────────────────────────────────────
\\rsection{Experience}

\\xentry{Microsoft}{Redmond, WA}{Principal Engineer, Azure Storage}{Jan. 2021 -- Present}
\\begin{xlist}
  \\item Architected the next-generation Blob Storage consistency layer (Paxos-based, C++, Rust); reduced
        metadata operation latency 55\\% while maintaining 99.999\\% durability SLA across 18 regions
  \\item Defined 3-year storage roadmap influencing \\$2B+ Azure capex spend; presented to Satya Nadella's LT
  \\item Grew org from 8 to 28 engineers across Seattle and Dublin; introduced structured on-call rotation
        cutting P0 incident rate by 62\\% year-over-year
  \\item Co-authored 2 patents on geo-distributed erasure coding; filed 2024
\\end{xlist}

\\vspace{4pt}
\\xentry{Google}{Seattle, WA}{Staff Software Engineer, Spanner}{Mar. 2016 -- Jan. 2021}
\\begin{xlist}
  \\item Led 14-engineer team shipping TrueTime-based external consistency for Spanner OLTP workloads;
        now serving 10T+ queries/day
  \\item Designed cross-region load-balancing algorithm reducing hotspot-induced tail latency 43\\%
  \\item Drove adoption of Abseil C++ across Spanner codebase (500K LOC); onboarded 3 partner teams
\\end{xlist}

\\vspace{4pt}
\\xentry{Dropbox (acquired Nifty, Inc.)}{San Francisco, CA}{Engineering Lead, Infrastructure}{Aug. 2013 -- Mar. 2016}
\\begin{xlist}
  \\item Built distributed metadata index (go, LevelDB) enabling sub-100 ms search across 500M+ files
  \\item Scaled team through acquisition; retained 100\\% of key engineers post-integration
\\end{xlist}

% ── SELECTED PROJECTS ─────────────────────────────────────
\\rsection{Selected Projects}

\\xproj{OpenRaft}{$|$ \\emph{Rust, Tokio, RocksDB}}{2023}
\\begin{xlist}
  \\item Production-grade Raft library; 1.4K GitHub stars; adopted by 3 commercial distributed databases
\\end{xlist}

\\vspace{3pt}
\\xproj{Chronicle DB}{$|$ \\emph{C++, io\\_uring, DPDK, mmap}}{2022}
\\begin{xlist}
  \\item Log-structured storage engine achieving 2.1M writes/sec on commodity NVMe via kernel-bypass I/O
\\end{xlist}

% ── EDUCATION ─────────────────────────────────────────────
\\rsection{Education}

\\xentry{MIT}{Cambridge, MA}{S.M. in Computer Science --- Distributed Systems}{2011 -- 2013}
\\vspace{5pt}
\\xentry{University of Texas at Austin}{Austin, TX}{B.S. in Computer Science, summa cum laude}{2007 -- 2011}

% ── SKILLS ────────────────────────────────────────────────
\\rsection{Technical Skills}
\\begin{itemize}[leftmargin=0pt, label={}]
  \\small\\item{
    \\textbf{Languages:} C++, Rust, Go, Python, Java \\quad
    \\textbf{Storage:} RocksDB, LevelDB, Spanner, Cassandra, S3 \\\\
    \\textbf{Consensus:} Raft, Paxos, Multi-Paxos, Viewstamped Replication \\\\
    \\textbf{Infra:} Kubernetes, Azure, GCP, DPDK, io\\_uring, eBPF, Terraform
  }
\\end{itemize}

\\end{document}`

// ─────────────────────────────────────────────────────────────────────────────
//  TEMPLATE 4 — DEVELOPER  (Skills-first · open-source focus · GitHub-heavy)
//  Best for: Backend / Systems / OSS engineers; roles at early-stage startups
// ─────────────────────────────────────────────────────────────────────────────
const DEVELOPER = `% ============================================================
%  DEVELOPER RESUME  (Skills-First Layout)
%  Open-source focus · GitHub-heavy · Backend / Systems engineers
%  Strong for: Startups, FAANG infra teams, OSS-driven companies
% ============================================================
\\documentclass[letterpaper,10.5pt]{article}

\\usepackage[top=0.55in, bottom=0.6in, left=0.75in, right=0.75in]{geometry}
\\usepackage[hidelinks]{hyperref}
\\usepackage[dvipsnames]{xcolor}
\\usepackage{enumitem}
\\usepackage{tabularx}
\\usepackage[T1]{fontenc}
\\usepackage{parskip}
\\usepackage{titlesec}

\\definecolor{accent}{RGB}{5, 150, 105}     % emerald green
\\definecolor{darkgray}{RGB}{31, 41, 55}
\\definecolor{midgray}{RGB}{75, 85, 99}
\\definecolor{lightgray}{RGB}{156, 163, 175}

\\pagestyle{empty}
\\setlength{\\parskip}{0pt}
\\setlength{\\tabcolsep}{0in}
\\raggedright

\\titleformat{\\section}
  {\\vspace{4pt}\\bfseries\\color{accent}}
  {}{0em}{}[{\\color{accent}\\vspace{1pt}\\hrule\\vspace{4pt}}]

\\newcommand{\\job}[4]{%
  \\begin{tabular*}{\\textwidth}[t]{l@{\\extracolsep{\\fill}}r}
    \\textbf{\\color{darkgray}#1} & {\\small\\color{midgray}#2} \\\\
    \\textit{\\small\\color{midgray}#3} & {\\small\\color{lightgray}#4} \\\\
  \\end{tabular*}\\vspace{-5pt}%
}

\\newcommand{\\oss}[3]{%
  \\begin{tabular*}{\\textwidth}{l@{\\extracolsep{\\fill}}r}
    \\textbf{\\color{darkgray}#1} \\hspace{4pt}{\\small\\color{midgray}#2}
    & {\\small\\color{lightgray}#3} \\\\
  \\end{tabular*}\\vspace{-5pt}%
}

\\newenvironment{dlist}{%
  \\begin{itemize}[leftmargin=*,nosep,topsep=4pt,label={\\color{accent}\\small$\\triangleright$}]
  \\small\\color{darkgray}
}{\\end{itemize}\\vspace{3pt}}

\\begin{document}

% ── HEADER ────────────────────────────────────────────────
\\begin{center}
  {\\Huge\\bfseries\\color{darkgray} Maya Patel}\\\\[4pt]
  {\\small\\color{midgray}
    \\href{mailto:maya@maypatel.dev}{maya@maypatel.dev}
    ~$\\cdot$~
    \\href{https://maypatel.dev}{\\underline{maypatel.dev}}
    ~$\\cdot$~
    \\href{https://github.com/mayapatel}{\\underline{github.com/mayapatel}}
    ~$\\cdot$~
    \\href{https://linkedin.com/in/mayapatel}{\\underline{linkedin.com/in/mayapatel}}
    ~$\\cdot$~
    Remote / San Francisco, CA
  }
\\end{center}

% ── TECHNICAL SKILLS (first — most scannable) ─────────────
\\section{Technical Skills}
\\begin{tabular*}{\\textwidth}{@{}l@{\\hspace{10pt}}l@{}}
  {\\small\\textbf{Languages:}}   & {\\small Rust, Go, Python, TypeScript, C++, SQL, Bash} \\\\[2pt]
  {\\small\\textbf{Backend:}}     & {\\small Axum, gRPC, Tokio, FastAPI, GraphQL, WebSockets, REST} \\\\[2pt]
  {\\small\\textbf{Databases:}}   & {\\small PostgreSQL, Redis, ScyllaDB, ClickHouse, SQLite, RocksDB} \\\\[2pt]
  {\\small\\textbf{Infra / DevOps:}} & {\\small Kubernetes, Docker, Terraform, GitHub Actions, Prometheus, Grafana, AWS, Fly.io} \\\\[2pt]
  {\\small\\textbf{Concepts:}}    & {\\small Async I/O, WASM, SIMD, Memory-mapped I/O, Zero-copy networking, Consensus} \\\\
\\end{tabular*}

% ── OPEN SOURCE & PROJECTS ────────────────────────────────
\\section{Open Source \\& Projects}

\\oss{turbostore}{$|$ \\emph{Rust, io\\_uring, WASM, S3}}{2024}
\\begin{dlist}
  \\item Embedded key-value store with WASM plugin support; 3.2M reads/sec on commodity hardware; 1.8K GitHub stars
  \\item Zero-copy Rust API; io\\_uring-backed I/O; LSM-tree with tiered compaction and Bloom filters
  \\item Adopted by 4 production systems; \\href{https://github.com/mayapatel/turbostore}{github.com/mayapatel/turbostore}
\\end{dlist}

\\vspace{3pt}
\\oss{sqloxide}{$|$ \\emph{Rust, Python FFI, ANTLR4, PyO3}}{2023}
\\begin{dlist}
  \\item 10$\\times$ faster SQL parser than sqlparse; PyPI: 300K+ monthly downloads; used in dbt-core test pipeline
  \\item ANSI SQL + PostgreSQL + MySQL dialects; AST visitor pattern; 99.4\\% coverage on SQLsmith fuzz corpus
  \\item \\href{https://github.com/mayapatel/sqloxide}{github.com/mayapatel/sqloxide}
\\end{dlist}

\\vspace{3pt}
\\oss{Contributor: tokio-rs / tokio}{$|$ \\emph{Rust, async, IOCP}}{2022--present}
\\begin{dlist}
  \\item Merged 9 PRs: Windows IOCP improvements, wake-up batching (8\\% throughput gain), timer wheel refactor
\\end{dlist}

% ── EXPERIENCE ────────────────────────────────────────────
\\section{Experience}

\\job{PlanetScale}{Remote}{Staff Engineer --- Storage Engine}{Jan. 2023 -- Present}
\\begin{dlist}
  \\item Rewrote VTTablet connection pooling layer (Go) eliminating 94\\% of p99 tail-latency spikes under contention
  \\item Implemented adaptive connection back-pressure algorithm; reduced MySQL deadlock rate from 0.4\\% to 0.02\\%
  \\item Designed schema-change framework supporting zero-downtime DDL on tables with 10B+ rows
  \\item On call rotation lead; drove MTTR from 47 min to 8 min through runbook automation
\\end{dlist}

\\vspace{3pt}
\\job{Cloudflare}{San Francisco, CA}{Software Engineer --- Workers Runtime}{May 2021 -- Jan. 2023}
\\begin{dlist}
  \\item Extended V8 isolate sandbox (C++) to support WASM component model; shipped to 275 PoPs worldwide
  \\item Reduced cold-start latency from 5ms to 900$\\mu$s via pre-initialisation snapshot optimisation
  \\item Co-designed Durable Objects storage API; wrote internal spec adopted as the team's API design standard
\\end{dlist}

\\vspace{3pt}
\\job{Figma}{San Francisco, CA}{Software Engineer Intern --- Multiplayer}{Jun. 2020 -- Aug. 2020}
\\begin{dlist}
  \\item Implemented OT-based conflict resolution for concurrent text editing; reduced merge conflicts 67\\%
  \\item Built WebSocket reconnection logic with optimistic state sync cutting perceived latency by 120ms
\\end{dlist}

% ── EDUCATION ─────────────────────────────────────────────
\\section{Education}
\\begin{tabular*}{\\textwidth}[t]{l@{\\extracolsep{\\fill}}r}
  \\textbf{University of Illinois Urbana-Champaign} & Urbana, IL \\\\
  \\textit{\\small B.S. in Computer Science, GPA 3.93/4.0 $|$ Systems \\ \\& Networking focus} & {\\small Aug. 2017 -- May 2021} \\\\
\\end{tabular*}

\\end{document}`

// ─────────────────────────────────────────────────────────────────────────────
//  COVER LETTER — CLASSIC
// ─────────────────────────────────────────────────────────────────────────────
const COVER_CLASSIC = `% ============================================================
%  CLASSIC COVER LETTER
% ============================================================
\\documentclass[letterpaper,11pt]{article}

\\usepackage[top=1in, bottom=1in, left=1.1in, right=1.1in]{geometry}
\\usepackage[hidelinks]{hyperref}
\\usepackage{parskip}

\\begin{document}
\\pagestyle{empty}

\\begin{flushright}
  John Doe \\\\
  \\href{mailto:john.doe@email.com}{john.doe@email.com} \\\\
  (555) 123-4567 \\\\
  \\href{https://linkedin.com/in/johndoe}{linkedin.com/in/johndoe}
\\end{flushright}

\\vspace{12pt}
\\today

\\vspace{12pt}
Hiring Manager \\\\
Engineering Team \\\\
Acme Corp \\\\
San Francisco, CA

\\vspace{12pt}
\\textbf{Re: Software Engineer Position}

\\vspace{8pt}
Dear Hiring Manager,

I am writing to express my strong interest in the Software Engineer position at Acme Corp.
With a B.S. in Computer Science from MIT and hands-on experience building scalable backend
systems, I am confident I can make an immediate and lasting contribution to your team.

During my internship at Google, I reduced API latency by 32\\% by redesigning the caching
layer for a service handling over 10 million daily requests. I also built an internal
dashboard that cut on-call alert triage time by 45\\%, demonstrating my ability to deliver
meaningful impact across both infrastructure and product engineering.

What excites me most about Acme Corp is your commitment to developer tooling and open
source. I have followed your work on distributed build systems closely and believe my
experience with Rust and performance-critical systems would align well with your roadmap.

I would welcome the opportunity to discuss how my background can contribute to your
goals. Thank you for your time and consideration.

\\vspace{24pt}
Sincerely,

\\vspace{32pt}
John Doe

\\end{document}`

// ─────────────────────────────────────────────────────────────────────────────
//  COVER LETTER — MODERN
// ─────────────────────────────────────────────────────────────────────────────
const COVER_MODERN = `% ============================================================
%  MODERN COVER LETTER
% ============================================================
\\documentclass[letterpaper,11pt]{article}

\\usepackage[top=0.8in, bottom=0.9in, left=1in, right=1in]{geometry}
\\usepackage[hidelinks]{hyperref}
\\usepackage[dvipsnames]{xcolor}
\\usepackage{parskip}
\\usepackage[T1]{fontenc}
\\usepackage[sfdefault]{roboto}

\\definecolor{accent}{RGB}{22, 163, 74}
\\definecolor{darkgray}{RGB}{55, 65, 81}

\\begin{document}
\\pagestyle{empty}

% ── HEADER BAR ────────────────────────────────────────────
{\\color{accent}\\rule{\\linewidth}{5pt}}
\\vspace{6pt}

\\begin{center}
  {\\Huge\\bfseries\\color{darkgray} Jane Smith}\\\\[4pt]
  {\\small
  \\href{mailto:jane.smith@email.com}{jane.smith@email.com}
  ~$\\cdot$~
  (555) 987-6543
  ~$\\cdot$~
  \\href{https://janesmith.dev}{janesmith.dev}
  ~$\\cdot$~
  San Francisco, CA}
\\end{center}
\\vspace{4pt}
{\\color{accent}\\rule{\\linewidth}{1.5pt}}
\\vspace{16pt}

\\today

\\vspace{12pt}
Hiring Manager \\\\
Product Engineering \\\\
Stripe, Inc. \\\\
South San Francisco, CA

\\vspace{12pt}
\\textbf{Re: Senior Software Engineer}

\\vspace{8pt}
Dear Hiring Manager,

I am thrilled to apply for the Senior Software Engineer role at Stripe. Having spent the
last four years building high-throughput financial infrastructure at companies like Airbnb
and Robinhood, I understand the precision and reliability that payment systems demand.

At Airbnb, I rebuilt the listing search ranking pipeline in Python and Spark, improving
booking conversion by 8\\%. At Robinhood, I shipped the fractional share trading feature
that drove a 12\\% increase in daily active users within 60 days of launch. These
experiences taught me to balance velocity with correctness --- a balance Stripe embodies
at every layer of its stack.

I am particularly drawn to Stripe's culture of writing and deep technical rigour. I
have read through several of your engineering blog posts on ledger design and idempotency,
and I believe my background in event-sourced systems would let me contribute meaningfully
from day one.

I would love to chat. Thank you for considering my application.

\\vspace{20pt}
Warm regards,

\\vspace{28pt}
{\\color{darkgray}\\textbf{Jane Smith}}

\\end{document}`

// ─────────────────────────────────────────────────────────────────────────────
//  TEMPLATE 5 — BLANK  (Start from scratch)
// ─────────────────────────────────────────────────────────────────────────────
const BLANK = `% ============================================================
%  CUSTOM RESUME  — Blank starter template
%  Edit freely. All standard packages are available.
%  Tip: Ctrl+Enter to compile, use Auto-compile for live preview
% ============================================================
\\documentclass[letterpaper,11pt]{article}

\\usepackage[top=0.75in, bottom=0.75in, left=1in, right=1in]{geometry}
\\usepackage[hidelinks]{hyperref}
\\usepackage[dvipsnames]{xcolor}
\\usepackage{enumitem}
\\usepackage{tabularx}
\\usepackage[T1]{fontenc}
\\usepackage{parskip}
% Uncomment for Roboto font:
% \\usepackage[sfdefault]{roboto}

\\setlength{\\parskip}{0pt}
\\pagestyle{empty}

% ── Helper commands (feel free to customise) ──────────────

% Section heading with rule
\\newcommand{\\rsection}[1]{%
  \\vspace{10pt}{\\large\\bfseries #1}\\vspace{3pt}\\hrule\\vspace{6pt}%
}

% Job / education entry: {Title}{Company}{Role/Degree}{Dates}
\\newcommand{\\entry}[4]{%
  \\begin{tabular*}{\\textwidth}[t]{l@{\\extracolsep{\\fill}}r}
    \\textbf{#1} & {\\small #2} \\\\
    \\textit{\\small #3} & {\\small #4} \\\\
  \\end{tabular*}\\vspace{-4pt}%
}

\\begin{document}

% ── HEADER ────────────────────────────────────────────────
\\begin{center}
  {\\Huge\\bfseries Your Name}\\\\[6pt]
  {\\small
    \\href{mailto:you@email.com}{you@email.com}
    \\quad$|$\\quad
    (000) 000-0000
    \\quad$|$\\quad
    \\href{https://linkedin.com/in/you}{linkedin.com/in/you}
    \\quad$|$\\quad
    City, Country
  }
\\end{center}

% ── EXPERIENCE ────────────────────────────────────────────
\\rsection{Experience}

\\entry{Job Title}{Company Name}{Your Role}{Month Year -- Month Year}
\\begin{itemize}[leftmargin=1.2em, nosep, topsep=4pt]
  \\small
  \\item Quantified achievement with impact (e.g., reduced latency 30\\%)
  \\item Another key contribution or technology used
\\end{itemize}

\\vspace{6pt}

% ── EDUCATION ─────────────────────────────────────────────
\\rsection{Education}

\\entry{University Name}{City, Country}{Degree, GPA}{Year -- Year}

% ── SKILLS ────────────────────────────────────────────────
\\rsection{Skills}

\\begin{itemize}[leftmargin=0pt, label={}]
  \\small
  \\item \\textbf{Languages:} ...
  \\item \\textbf{Frameworks:} ...
  \\item \\textbf{Tools:} ...
\\end{itemize}

\\end{document}`

// ─────────────────────────────────────────────────────────────────────────────

export const resumeTemplates: Template[] = [
  {
    id: 'jake',
    name: 'Jake / FAANG',
    description: 'Most-used template for Google, Meta, Amazon — ATS ~98%',
    content: JAKE,
  },
  {
    id: 'modern',
    name: 'Modern Pro',
    description: 'Navy-blue accents — Senior SWE, ML Engineer, Apple/Netflix',
    content: MODERN,
  },
  {
    id: 'minimal',
    name: 'Minimal Executive',
    description: 'Zero color, generous whitespace — Staff/Principal/EM roles',
    content: MINIMAL,
  },
  {
    id: 'developer',
    name: 'Developer / OSS',
    description: 'Skills-first, GitHub-heavy — Backend, Systems, OSS engineers',
    content: DEVELOPER,
  },
  {
    id: 'blank',
    name: 'Custom / Blank',
    description: 'Start from scratch with a minimal skeleton',
    content: BLANK,
  },
]

export const coverLetterTemplates: Template[] = [
  { id: 'cover-classic', name: 'Classic', description: 'Clean professional letter', content: COVER_CLASSIC },
  { id: 'cover-modern',  name: 'Modern',  description: 'Bold header band with accent color', content: COVER_MODERN },
]

export const templates: Template[] = resumeTemplates
