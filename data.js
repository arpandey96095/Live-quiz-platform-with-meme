// Research 101 Q & A - Questions & Media Data
// Source: Selected_Research_MCQs_Easy_to_Tough.pdf (excluding questions 6, 13, 17)
// Updated video lists from ./right and ./wrong

window.QUIZ_DATA = {
  title: "Research 101 Q & A",
  subtitle: "Research Paper Writing & Publication",
  backgroundVideo: "background%20design.mp4",
  hussAudio: "huss_huss.mp3",
  audio2: "chaliye-shuru-karte-hai_jD4Gwwq.mp3",
  rules: [
    {
      number: 1,
      title: "Raise Your Hands, Not Legs",
      text: "Raise your hands, not legs, to tell the answer."
    },
    {
      number: 2,
      title: "No Cheating Rule",
      text: "Participants are not allowed to use external resources, such as the internet, notes."
    },
    {
      number: 3,
      title: "No Huss Huss During Session",
      text: "Don't huss huss huss while session ongoing — allowed at the end only!",
      hasHussButton: true
    }
  ],
  rightVideos: [
    "right/17571cde58425e6da1776604225cdee1.mp4",
    "right/261a531c7df7035c05e8c0289708c512.mp4",
    "right/56f034b377e468a666d03e6ee70f9939.mp4",
    "right/6fd68fecdf638663d1fe138424bb31ac_720w.mp4",
    "right/7c01d1e177306acc506fcd83a4c806de.mp4",
    "right/7c2033ad0ff83d4a4d368cce8dc5c4fc.mp4",
    "right/ac72b0677e4de9169a00a6f2f60fd589_720w.mp4",
    "right/b424b82790eb20489ab4599e4cfdf93d_720w.mp4",
    "right/b6a083830f5435bd7d2329d1b84f37b6_720w.mp4",
    "right/vibzztime_ssspin.io_1796815755.mp4",
    "right/yashchaudhari2214034_ssspin.io_1796815809.mp4"
  ],
  wrongVideos: [
    "wrong/0987c70dba35b927fc73bd6bfc859acb_720w.mp4",
    "wrong/2f4be4d6584de494f3e05bf23079cc21.mp4",
    "wrong/4727306a2c4ce2e2aad23080d63ed29f.mp4",
    "wrong/4d0cacd6a029b06b05e13184a5eff949_720w.mp4",
    "wrong/910d1de8a06585ef38713daf70e649c2.mp4",
    "wrong/a7bfae3be41d79785188e46aa47b59e6_540w.mp4",
    "wrong/ad1254faa7903454c097a188a478b85e_720w.mp4",
    "wrong/daaa0f535e2df70afb6e150fbc12fb0b_540w.mp4",
    "wrong/f7578605b0b477c4f50ad83f89ca4e13_720w.mp4",
    "wrong/iamharshitaaaaa____ssspin.io_1796815857.mp4",
    "wrong/mamtasatish1980_ssspin.io_1796815904.mp4"
  ],
  questions: [
    {
      originalNumber: 1,
      difficulty: "Easy",
      question: "What is a research gap?",
      options: [
        { key: "A", text: "A missing page in a manuscript" },
        { key: "B", text: "An unanswered or insufficiently explored issue in existing knowledge" },
        { key: "C", text: "A gap between paragraphs" },
        { key: "D", text: "A journal's publication delay" }
      ],
      correctKey: "B",
      why: "A research gap is an area where existing evidence or understanding is limited."
    },
    {
      originalNumber: 2,
      difficulty: "Easy",
      question: "Which search strategy is most likely to find relevant scholarly literature efficiently?",
      options: [
        { key: "A", text: "Search only one broad word" },
        { key: "B", text: "Combine key concepts with Boolean operators" },
        { key: "C", text: "Use social-media hashtags only" },
        { key: "D", text: "Read papers in random order" }
      ],
      correctKey: "B",
      why: "Combining keywords with AND, OR and phrase searching can make database searches more precise."
    },
    {
      originalNumber: 3,
      difficulty: "Easy",
      question: "A researcher reads an article's reference list to discover earlier relevant studies. What technique is this?",
      options: [
        { key: "A", text: "Reference chaining" },
        { key: "B", text: "Data imputation" },
        { key: "C", text: "Random sampling" },
        { key: "D", text: "Double blinding" }
      ],
      correctKey: "A",
      why: "Reference chaining uses cited works to identify additional relevant literature."
    },
    {
      originalNumber: 4,
      difficulty: "Easy",
      question: "Which sampling method gives every member of a defined population an equal chance of selection?",
      options: [
        { key: "A", text: "Convenience sampling" },
        { key: "B", text: "Snowball sampling" },
        { key: "C", text: "Purposive sampling" },
        { key: "D", text: "Simple random sampling" }
      ],
      correctKey: "D",
      why: "Simple random sampling gives each population member an equal selection probability."
    },
    {
      originalNumber: 5,
      difficulty: "Medium",
      question: "A researcher surveys the first 50 people who enter a campus cafeteria. What sampling method is being used?",
      options: [
        { key: "A", text: "Stratified sampling" },
        { key: "B", text: "Convenience sampling" },
        { key: "C", text: "Cluster random sampling" },
        { key: "D", text: "Systematic random sampling" }
      ],
      correctKey: "B",
      why: "Participants are selected because they are readily available."
    },
    {
      originalNumber: 7,
      difficulty: "Medium",
      question: "Which is an example of primary data?",
      options: [
        { key: "A", text: "Census figures downloaded from a government report" },
        { key: "B", text: "A published meta-analysis" },
        { key: "C", text: "Responses collected directly through the researcher's survey" },
        { key: "D", text: "A textbook chapter" }
      ],
      correctKey: "C",
      why: "Primary data is collected firsthand for the study."
    },
    {
      originalNumber: 8,
      difficulty: "Medium",
      question: "Which method is especially useful for collecting detailed personal experiences?",
      options: [
        { key: "A", text: "Structured numerical test only" },
        { key: "B", text: "In-depth interview" },
        { key: "C", text: "Automated page count" },
        { key: "D", text: "Citation analysis" }
      ],
      correctKey: "B",
      why: "In-depth interviews allow participants to explain experiences in detail."
    },
    {
      originalNumber: 9,
      difficulty: "Medium",
      question: "A researcher invents measurements that were never collected. This is:",
      options: [
        { key: "A", text: "Fabrication" },
        { key: "B", text: "Citation" },
        { key: "C", text: "Peer review" },
        { key: "D", text: "Replication" }
      ],
      correctKey: "A",
      why: "Fabrication means making up data or results and recording or reporting them."
    },
    {
      originalNumber: 10,
      difficulty: "Medium",
      question: "What is plagiarism?",
      options: [
        { key: "A", text: "Reusing a method with proper citation" },
        { key: "B", text: "Presenting another person's words or ideas as one's own without appropriate credit" },
        { key: "C", text: "Reporting a negative result" },
        { key: "D", text: "Publishing in a peer-reviewed journal" }
      ],
      correctKey: "B",
      why: "Plagiarism is the unattributed use of another person's intellectual work."
    },
    {
      originalNumber: 11,
      difficulty: "Medium",
      question: "What is the purpose of a reference list?",
      options: [
        { key: "A", text: "To list sources cited in the manuscript" },
        { key: "B", text: "To list every book the author owns" },
        { key: "C", text: "To replace in-text citations" },
        { key: "D", text: "To describe the research budget" }
      ],
      correctKey: "A",
      why: "The reference list provides bibliographic details for works cited in the paper."
    },
    {
      originalNumber: 12,
      difficulty: "Medium",
      question: "What does DOI stand for?",
      options: [
        { key: "A", text: "Data Output Index" },
        { key: "B", text: "Digital Object Identifier" },
        { key: "C", text: "Document Ownership Information" },
        { key: "D", text: "Directory of Institutions" }
      ],
      correctKey: "B",
      why: "A DOI is a persistent identifier for a digital object, commonly a scholarly article."
    },
    {
      originalNumber: 14,
      difficulty: "Medium-Tough",
      question: "Which factor is most important when selecting a journal?",
      options: [
        { key: "A", text: "Whether its scope matches the manuscript and its practices are credible" },
        { key: "B", text: "Whether its name is the longest" },
        { key: "C", text: "Whether it guarantees acceptance" },
        { key: "D", text: "Whether it accepts every paper without review" }
      ],
      correctKey: "A",
      why: "Scope fit and trustworthy editorial and review practices are central to journal selection."
    },
    {
      originalNumber: 15,
      difficulty: "Medium-Tough",
      question: "What does open access mean in scholarly publishing?",
      options: [
        { key: "A", text: "Articles are freely accessible online to readers" },
        { key: "B", text: "Every author must publish anonymously" },
        { key: "C", text: "Articles cannot be cited" },
        { key: "D", text: "Research is not reviewed" }
      ],
      correctKey: "A",
      why: "Open access makes scholarly content available without a reader subscription paywall, subject to the licence terms."
    },
    {
      originalNumber: 16,
      difficulty: "Tough",
      question: "A researcher finds that the study did not support the original hypothesis. What is the best practice?",
      options: [
        { key: "A", text: "Hide the findings" },
        { key: "B", text: "Change the data" },
        { key: "C", text: "Report the results accurately and discuss possible explanations" },
        { key: "D", text: "Claim the hypothesis was confirmed" }
      ],
      correctKey: "C",
      why: "Research integrity requires accurate reporting, including null or unexpected findings."
    },
    {
      originalNumber: 18,
      difficulty: "Tough",
      question: "A p-value is 0.03. Using a significance level of 0.05, what is the conventional decision?",
      options: [
        { key: "A", text: "Fail to reject the null hypothesis" },
        { key: "B", text: "Reject the null hypothesis" },
        { key: "C", text: "Prove the research hypothesis is true" },
        { key: "D", text: "Prove there is no effect" }
      ],
      correctKey: "B",
      why: "Since 0.03 is below 0.05, the result is statistically significant under this decision rule; it does not prove the alternative hypothesis."
    },
    {
      originalNumber: 19,
      difficulty: "Tough",
      question: "What is a retraction?",
      options: [
        { key: "A", text: "A formal notice that a published article is withdrawn from the scholarly record" },
        { key: "B", text: "A routine spelling edit before publication" },
        { key: "C", text: "A request for more references" },
        { key: "D", text: "A journal's call for papers" }
      ],
      correctKey: "A",
      why: "Retraction signals that an article should no longer be relied on as part of the trustworthy scholarly record."
    }
  ]
};
