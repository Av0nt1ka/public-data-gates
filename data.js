// All questions, rules and checks. Built from the original Python project.
window.PDG={
 "journey": {
  "gates": [
   {
    "name": "Identify",
    "ask": "What is this data, and who answers for it?",
    "domains": [
     "Governance",
     "Anonymisation claim"
    ],
    "eu": "GDPR Art. 4(1) covers any information about an identified or identifiable person. Recital 26 leaves truly anonymous data outside.",
    "sg": "The PDPA also turns on whether a person can be identified, on its own or with other information.",
    "rules": [
     {
      "kind": "Needs legal review",
      "title": "Is this personal data at all?",
      "text": "You're unsure. Treat it as personal until someone can show individuals can't be identified, including by linking datasets.",
      "cite": "Act s.2(t)",
      "when": {
       "personal": [
        "unsure"
       ]
      },
      "ask": [
       "Can anyone be singled out by combining fields?",
       "Who holds the linking keys?"
      ],
      "evidence": [
       "Identifiability assessment"
      ],
      "penalty": ""
     },
     {
      "kind": "Needs legal review",
      "title": "Anonymisation claim",
      "text": "The Act covers data about identifiable individuals. Test whether re-identification is realistically possible before relying on this.",
      "cite": "Act s.2(t)",
      "when": {
       "personal": [
        "anonymised"
       ]
      },
      "ask": [
       "Who could re-identify, and with what other data?",
       "Are small groups suppressed?"
      ],
      "evidence": [
       "Anonymisation method and re-identification test"
      ],
      "penalty": ""
     },
     {
      "kind": "Needs legal review",
      "title": "Publicly available data exclusion",
      "text": "The Act excludes data made public by the person themselves, or by someone legally obliged to publish it. Check every source meets that. 'It was online' isn't enough.",
      "cite": "Act s.3(c)(ii)",
      "when": {
       "source": [
        "public"
       ]
      },
      "ask": [
       "Who made it public, and were they the person or legally bound to?"
      ],
      "evidence": [
       "Source-by-source provenance log"
      ],
      "penalty": ""
     },
     {
      "kind": "Proposed safeguard (not law)",
      "title": "Do a data protection impact assessment anyway",
      "text": "The Act requires one only of Significant Data Fiduciaries. For AI on citizen data, do it regardless.",
      "cite": "",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ]
      },
      "ask": [
       "Who can stop the project on the findings?"
      ],
      "evidence": [
       "Signed assessment"
      ],
      "penalty": ""
     },
     {
      "kind": "Proposed safeguard (not law)",
      "title": "Publish a plain-language register entry",
      "text": "Say what the system does, which data it uses, who built it and who to complain to.",
      "cite": "",
      "when": {},
      "ask": [
       "Would a citizen understand it?"
      ],
      "evidence": [
       "Public register page"
      ],
      "penalty": ""
     },
     {
      "kind": "Needs legal review",
      "title": "Has the department been exempted or designated?",
      "text": "Check current notifications: s.17(2)(a) exemption, or Significant Data Fiduciary designation (which adds audits and impact assessments).",
      "cite": "Act ss.10, 17(2)(a)",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ]
      },
      "ask": [
       "What has been notified as of today?"
      ],
      "evidence": [
       "Dated notification search"
      ],
      "penalty": "SDF duties: up to Rs 150 crore"
     },
     {
      "kind": "Legal requirement",
      "title": "Publish a contact person",
      "text": "Publish who can answer questions about processing.",
      "cite": "Act s.8(9); Rule 9",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ]
      },
      "ask": [
       "Is the contact monitored?"
      ],
      "evidence": [
       "Published page"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     },
     {
      "kind": "Needs legal review",
      "title": "Sector rules for this data",
      "text": "DPDP isn't the whole picture for ID numbers, health or financial data. Check Aadhaar law and sector regulators.",
      "cite": "Act s.38",
      "when": {
       "data": [
        "identity",
        "health",
        "financial"
       ]
      },
      "ask": [
       "Which regulator or statute is stricter?"
      ],
      "evidence": [
       "Sector law map"
      ],
      "penalty": ""
     }
    ]
   },
   {
    "name": "Basis",
    "ask": "Why are you allowed to use it?",
    "domains": [
     "Lawful basis and purpose"
    ],
    "eu": "Six lawful bases in Art. 6. Public bodies mostly rely on a task carried out in the public interest, and can't use legitimate interests for their official tasks.",
    "sg": "For private organisations: consent, deemed consent or a listed exception, including legitimate interests.",
    "rules": [
     {
      "kind": "Legal requirement",
      "title": "A lawful basis is required",
      "text": "Personal data may be processed only for a lawful purpose, with consent or a listed legitimate use.",
      "cite": "Act s.4",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ]
      },
      "ask": [
       "Which clause, for which field, for which purpose?"
      ],
      "evidence": [
       "Basis register"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     },
     {
      "kind": "Needs legal review",
      "title": "No clear lawful basis",
      "text": "Don't start processing until you can name the clause you rely on.",
      "cite": "Act ss.4, 6, 7",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "basis": [
        "unsure"
       ]
      },
      "ask": [
       "What would we tell a citizen who asked why we have this?"
      ],
      "evidence": [
       "Written legal opinion"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     },
     {
      "kind": "Legal requirement",
      "title": "State processing standards for benefits and services",
      "text": "Relying on s.7(b) means following the Second Schedule: purpose and necessity limits, reasonable accuracy, limited retention, security, a contact point and accountability.",
      "cite": "Act s.7(b); Rule 5; Second Schedule",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "basis": [
        "s7b"
       ]
      },
      "ask": [
       "Is every field needed for this benefit?",
       "Has the person been told, with a contact?"
      ],
      "evidence": [
       "Second Schedule checklist"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     },
     {
      "kind": "Needs legal review",
      "title": "Check the s.7(b) conditions",
      "text": "It applies where the person earlier consented to State processing for a benefit or service, or the data sits in a notified government database. Confirm which.",
      "cite": "Act s.7(b)",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "basis": [
        "s7b"
       ]
      },
      "ask": [
       "Was there earlier consent, or which notified database is it?"
      ],
      "evidence": [
       "Consent record or notification reference"
      ],
      "penalty": ""
     },
     {
      "kind": "Needs legal review",
      "title": "Identify the statutory function",
      "text": "s.7(c) covers State functions under law, or sovereignty and security. Name the provision. A general wish to 'use AI' isn't a function.",
      "cite": "Act s.7(c)",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "basis": [
        "s7c"
       ]
      },
      "ask": [
       "Which Act or rule, and which section?"
      ],
      "evidence": [
       "Function-to-processing map"
      ],
      "penalty": ""
     },
     {
      "kind": "Needs legal review",
      "title": "Purpose may have drifted",
      "text": "Training an AI model is often a new purpose. Check the original basis actually covers it.",
      "cite": "Act ss.4, 6(1), 7",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "purpose": [
        "ai_training"
       ]
      },
      "ask": [
       "Would the citizen expect this use?",
       "Can a narrower model or synthetic data do the job?"
      ],
      "evidence": [
       "Compatibility note"
      ],
      "penalty": ""
     },
     {
      "kind": "Needs legal review",
      "title": "Research or statistics exemption",
      "text": "The Act doesn't apply to research, archiving or statistics only if no decision about a specific person follows AND the prescribed standards are met.",
      "cite": "Act s.17(2)(b); Rule 16; Second Schedule",
      "when": {
       "purpose": [
        "research"
       ]
      },
      "ask": [
       "Can any output flow back to a named person?"
      ],
      "evidence": [
       "Separation controls between research and operations"
      ],
      "penalty": ""
     },
     {
      "kind": "Needs legal review",
      "title": "Research claim conflicts with individual decisions",
      "text": "You've said the system affects decisions about people. The research exemption won't cover that.",
      "cite": "Act s.17(2)(b)",
      "when": {
       "purpose": [
        "research"
       ],
       "decisions": [
        "yes"
       ]
      },
      "ask": [
       "Which outputs touch individuals?"
      ],
      "evidence": [
       "Redrawn purpose statement"
      ],
      "penalty": ""
     }
    ]
   },
   {
    "name": "Notice",
    "ask": "Do people know, and could they say no?",
    "domains": [
     "Notice and consent",
     "Children"
    ],
    "eu": "Arts. 12 to 14 set out what people must be told. For online services, a child can consent from 16, and states may lower that to 13.",
    "sg": "Organisations must state their purposes. The Act sets no age of consent; regulator guidance treats 13 and over as generally able to consent.",
    "rules": [
     {
      "kind": "Legal requirement",
      "title": "Notice and valid consent",
      "text": "Consent needs a notice and must be free, specific, informed, unconditional and unambiguous, limited to what's necessary, and as easy to withdraw as to give.",
      "cite": "Act ss.5, 6; Rule 3",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "basis": [
        "consent"
       ]
      },
      "ask": [
       "Does the notice itemise data and purpose?",
       "Is it offered in English or an Eighth Schedule language?"
      ],
      "evidence": [
       "Notice versions",
       "Consent logs"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     },
     {
      "kind": "Needs legal review",
      "title": "Is consent really free?",
      "text": "People who need a benefit may not feel able to refuse a government department. Check whether another basis fits better.",
      "cite": "Act s.6(1)",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "basis": [
        "consent"
       ],
       "purpose": [
        "benefit"
       ]
      },
      "ask": [
       "What happens to someone who says no?"
      ],
      "evidence": [
       "Alternative route for people who refuse"
      ],
      "penalty": ""
     },
     {
      "kind": "Legal requirement",
      "title": "Withdrawal of consent",
      "text": "Withdrawing must be as easy as giving. Then stop processing, and make processors stop, unless law requires or authorises it.",
      "cite": "Act s.6(4)-(6)",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "basis": [
        "consent"
       ]
      },
      "ask": [
       "Does withdrawal reach vendors and training sets?"
      ],
      "evidence": [
       "Withdrawal workflow test"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     },
     {
      "kind": "Legal requirement",
      "title": "You carry the burden of proof",
      "text": "If consent is disputed, the fiduciary has to show that notice was given and consent obtained.",
      "cite": "Act s.6(10)",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "basis": [
        "consent"
       ]
      },
      "ask": [
       "Could we produce one person's consent today?"
      ],
      "evidence": [
       "Time-stamped consent records"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     },
     {
      "kind": "Legal requirement",
      "title": "Consent collected before commencement",
      "text": "Send notice as soon as reasonably practicable. Processing may continue until consent is withdrawn.",
      "cite": "Act s.5(2)",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "basis": [
        "consent"
       ]
      },
      "ask": [
       "Which old records rest on consent?"
      ],
      "evidence": [
       "Legacy notice campaign record"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     },
     {
      "kind": "Legal requirement",
      "title": "Children's data",
      "text": "Verifiable parental consent, and no tracking, behavioural monitoring or targeted ads, subject to prescribed exemptions.",
      "cite": "Act s.9; Rules 10-12; Fourth Schedule",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "data": [
        "children"
       ]
      },
      "ask": [
       "How do we know the age and verify the parent?"
      ],
      "evidence": [
       "Consent verification design"
      ],
      "penalty": "Up to Rs 200 crore"
     },
     {
      "kind": "Needs legal review",
      "title": "Do children's exemptions apply?",
      "text": "Some State functions and benefits are exempted on conditions. Don't assume yours is.",
      "cite": "Rule 12; Fourth Schedule",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "data": [
        "children"
       ]
      },
      "ask": [
       "Which Fourth Schedule entry, and are its conditions met?"
      ],
      "evidence": [
       "Exemption note"
      ],
      "penalty": ""
     }
    ]
   },
   {
    "name": "Minimise",
    "ask": "Is it only what's needed, for only as long?",
    "domains": [
     "Data quality and minimisation",
     "Retention"
    ],
    "eu": "Art. 5(1) asks for data minimisation, accuracy and storage limitation.",
    "sg": "Organisations must stop keeping personal data once no legal or business purpose needs it (s.25).",
    "rules": [
     {
      "kind": "Legal requirement",
      "title": "Accuracy and completeness",
      "text": "Where data is used for a decision affecting someone, or disclosed to another data fiduciary, make sure it's complete, accurate and consistent.",
      "cite": "Act s.8(3)",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "decisions": [
        "yes"
       ]
      },
      "ask": [
       "How stale can a record be?",
       "Who fixes a mismatch across databases?"
      ],
      "evidence": [
       "Data quality checks",
       "Error log"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     },
     {
      "kind": "Legal requirement",
      "title": "Accuracy when disclosing",
      "text": "Disclosure to another data fiduciary triggers the same accuracy duty.",
      "cite": "Act s.8(3)",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "sharing": [
        "fiduciary",
        "department"
       ]
      },
      "ask": [
       "What do we verify before sending?"
      ],
      "evidence": [
       "Pre-transfer checks"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     },
     {
      "kind": "Needs legal review",
      "title": "Indefinite retention",
      "text": "State bodies are relieved of the s.8(7) erasure duty, but Second Schedule standards (where they apply) still limit retention. Justify this.",
      "cite": "Act s.17(4); Second Schedule",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "retention": [
        "indefinite"
       ]
      },
      "ask": [
       "What breaks if we delete after three years?"
      ],
      "evidence": [
       "Written justification and review date"
      ],
      "penalty": ""
     },
     {
      "kind": "Proposed safeguard (not law)",
      "title": "Minimise and pseudonymise",
      "text": "Drop fields the model doesn't need. Separate identifiers from training data.",
      "cite": "",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ]
      },
      "ask": [
       "What happens if we drop this field?"
      ],
      "evidence": [
       "Field-by-field justification"
      ],
      "penalty": ""
     }
    ]
   },
   {
    "name": "Protect",
    "ask": "What happens if something goes wrong?",
    "domains": [
     "Security",
     "Breach response"
    ],
    "eu": "Security under Art. 32. The regulator hears within 72 hours unless risk is unlikely. A move to 96 hours is proposed, not law.",
    "sg": "Reasonable security under s.24. A notifiable breach goes to the regulator within 3 calendar days of assessing it as notifiable.",
    "rules": [
     {
      "kind": "Legal requirement",
      "title": "Reasonable security safeguards",
      "text": "Encryption or masking, access control, logs and monitoring, backups, processor clauses. Penalty can reach Rs 250 crore.",
      "cite": "Act s.8(5); Rule 6",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ]
      },
      "ask": [
       "Who can export the whole dataset?",
       "When did we last test restore?"
      ],
      "evidence": [
       "Access reviews",
       "Logs",
       "Backup tests"
      ],
      "penalty": "Up to Rs 250 crore"
     },
     {
      "kind": "Legal requirement",
      "title": "Breach notification",
      "text": "Tell affected people and the Data Protection Board without delay; give the Board detail within 72 hours unless it allows longer.",
      "cite": "Act s.8(6); Rule 7",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ]
      },
      "ask": [
       "Who decides it's a breach at 2 am?",
       "Does the vendor's contract make them tell us fast enough?"
      ],
      "evidence": [
       "Incident runbook and drill record"
      ],
      "penalty": "Up to Rs 200 crore"
     },
     {
      "kind": "Legal requirement",
      "title": "Keep logs for at least a year",
      "text": "Personal data, traffic data and processing logs must be kept for a minimum of one year for listed purposes.",
      "cite": "Rules 6(1)(e), 8(3)",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ]
      },
      "ask": [
       "Can we reconstruct who saw a record?"
      ],
      "evidence": [
       "Retention schedule"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     },
     {
      "kind": "Needs legal review",
      "title": "Broad access",
      "text": "Hard to square with access control as a safeguard.",
      "cite": "Rule 6(1)",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "access": [
        "broad"
       ]
      },
      "ask": [
       "Which roles truly need row-level data?"
      ],
      "evidence": [
       "Role matrix"
      ],
      "penalty": "Up to Rs 250 crore (safeguards)"
     }
    ]
   },
   {
    "name": "Share",
    "ask": "Who else gets to touch it?",
    "domains": [
     "Vendors and sharing"
    ],
    "eu": "Processors need a contract meeting Art. 28. Transfers out of the EU need an adequacy decision or another safeguard.",
    "sg": "Transfers abroad need protection comparable to the PDPA's.",
    "rules": [
     {
      "kind": "Legal requirement",
      "title": "Processor contract",
      "text": "A vendor may process for you only under a valid contract. You stay responsible.",
      "cite": "Act s.8(1), 8(2); Rule 6",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "sharing": [
        "vendor"
       ]
      },
      "ask": [
       "Can the vendor reuse data or train on it?",
       "Sub-processors? Deletion and audit rights?"
      ],
      "evidence": [
       "Signed data processing agreement"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     },
     {
      "kind": "Needs legal review",
      "title": "Who decides purpose and means?",
      "text": "If the other body uses the data for its own ends, it's a fiduciary in its own right and needs its own lawful basis.",
      "cite": "Act s.2(i), s.4",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "sharing": [
        "fiduciary",
        "department"
       ]
      },
      "ask": [
       "Who chose the fields and the use?"
      ],
      "evidence": [
       "Role allocation and data sharing agreement"
      ],
      "penalty": ""
     },
     {
      "kind": "Needs legal review",
      "title": "Cross-border transfer",
      "text": "The Centre can restrict transfers to notified countries, and stricter sector laws still apply. Check both.",
      "cite": "Act s.16; Rules 13, 15",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "sharing": [
        "abroad"
       ]
      },
      "ask": [
       "Where do backups, support staff and model APIs sit?"
      ],
      "evidence": [
       "Data location map"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     }
    ]
   },
   {
    "name": "Redress",
    "ask": "Can the person push back?",
    "domains": [
     "Rights and grievances"
    ],
    "eu": "Access, correction, erasure and objection, with conditions. Answers are normally due within one month.",
    "sg": "Rights of access and correction (ss.21 and 22).",
    "rules": [
     {
      "kind": "Legal requirement",
      "title": "Grievance redressal",
      "text": "Give people a readily available grievance route and publish a response period of 90 days or less. They must use it before going to the Board.",
      "cite": "Act ss.8(10), 13; Rule 14",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ]
      },
      "ask": [
       "Can someone without a smartphone complain?"
      ],
      "evidence": [
       "Grievance register and response times"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     },
     {
      "kind": "Legal requirement",
      "title": "Access, correction and erasure rights",
      "text": "These attach to consent and s.7(a). Be ready to give a summary of data and sharing, and to correct it. The s.8(7) and s.12(3) erasure duties don't apply to the State.",
      "cite": "Act ss.11, 12, 17(4)",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "basis": [
        "consent",
        "s7a"
       ]
      },
      "ask": [
       "How do we verify the requester without collecting more data?"
      ],
      "evidence": [
       "Request log"
      ],
      "penalty": "Up to Rs 50 crore (any other breach)"
     },
     {
      "kind": "Needs legal review",
      "title": "Statutory access and correction rights may not apply",
      "text": "ss.11 and 12 refer to consent and s.7(a), not s.7(b) or (c). Check other law and scheme rules before telling citizens what they can ask for.",
      "cite": "Act ss.11(1), 12(1)",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "basis": [
        "s7b",
        "s7c"
       ]
      },
      "ask": [
       "Does RTI, scheme law or a citizen charter give a route?"
      ],
      "evidence": [
       "Legal note on available remedies"
      ],
      "penalty": ""
     },
     {
      "kind": "Proposed safeguard (not law)",
      "title": "Offer access and correction anyway",
      "text": "Someone wrongly excluded from a benefit needs to see and fix the record, whatever the legal basis.",
      "cite": "",
      "when": {
       "personal": [
        "yes",
        "unsure"
       ],
       "basis": [
        "s7b",
        "s7c"
       ]
      },
      "ask": [
       "How long does a fix take, and is the benefit held meanwhile?"
      ],
      "evidence": [
       "Correction procedure"
      ],
      "penalty": ""
     }
    ]
   },
   {
    "name": "Decide",
    "ask": "Will a machine decide something about them?",
    "domains": [
     "AI and automated decisions"
    ],
    "eu": "Art. 22 limits decisions based solely on automated processing that seriously affect people. Impact assessments apply to high-risk uses. The AI Act sits alongside.",
    "sg": "The PDPA has no matching right. The government's AI governance framework is voluntary guidance.",
    "rules": [
     {
      "kind": "Proposed safeguard (not law)",
      "title": "Human review and appeal",
      "text": "Let a named officer review any adverse automated output, and tell the person how to challenge it.",
      "cite": "",
      "when": {
       "decisions": [
        "yes"
       ]
      },
      "ask": [
       "Does the reviewer have time and authority to overrule?"
      ],
      "evidence": [
       "Override rate",
       "Appeal log"
      ],
      "penalty": ""
     },
     {
      "kind": "Proposed safeguard (not law)",
      "title": "Test for unequal error rates",
      "text": "Compare errors across gender, district, language and other relevant groups before and after launch.",
      "cite": "",
      "when": {
       "decisions": [
        "yes"
       ]
      },
      "ask": [
       "What gap would make us pause?"
      ],
      "evidence": [
       "Test results by group"
      ],
      "penalty": ""
     }
    ]
   }
  ],
  "controls": [
   {
    "id": "c01",
    "domain": "Governance",
    "question": "Is it written down who the data fiduciary is, and who only processes on its behalf?",
    "cite": "Act ss.2, 8(1)",
    "fix": "Record roles for every body that touches the data.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c02",
    "domain": "Governance",
    "question": "Are technical and organisational measures in place so the Act is actually followed (named owner, policy, review)?",
    "cite": "Act s.8(4)",
    "fix": "Name an accountable officer and set a review cycle.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c03",
    "domain": "Governance",
    "question": "Is a contact person for data questions published?",
    "cite": "Act s.8(9); Rule 9",
    "fix": "Publish a monitored contact on the website and in notices.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c04",
    "domain": "Governance",
    "question": "Is there a current inventory of the personal data, fields and systems involved?",
    "cite": "",
    "fix": "Build a field-level data inventory.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c05",
    "domain": "Governance",
    "question": "Has someone assessed the privacy impact before launch, with power to stop it?",
    "cite": "Mandatory only for notified Significant Data Fiduciaries (Act s.10; Rule 13)",
    "fix": "Run and sign off an impact assessment.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c06",
    "domain": "Governance",
    "question": "Are staff who handle this data trained on it?",
    "cite": "",
    "fix": "Train by role and keep attendance records.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c07",
    "domain": "Lawful basis and purpose",
    "question": "Is a lawful basis recorded for each purpose?",
    "cite": "Act ss.4, 6, 7",
    "fix": "Create a basis register: purpose, fields, clause.",
    "law": true,
    "critical": true,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c08",
    "domain": "Lawful basis and purpose",
    "question": "Does the processing meet every Second Schedule standard?",
    "cite": "Act s.7(b); Rule 5; Second Schedule",
    "fix": "Check each standard and record the evidence.",
    "law": true,
    "critical": true,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "basis": [
      "s7b"
     ]
    }
   },
   {
    "id": "c09",
    "domain": "Lawful basis and purpose",
    "question": "Is the specific statutory function, and the law conferring it, identified?",
    "cite": "Act s.7(c)",
    "fix": "Map each processing step to a section of a law.",
    "law": true,
    "critical": true,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "basis": [
      "s7c"
     ]
    }
   },
   {
    "id": "c10",
    "domain": "Lawful basis and purpose",
    "question": "If relying on the research exemption, are the Second Schedule standards met and no individual decisions taken?",
    "cite": "Act s.17(2)(b); Rule 16",
    "fix": "Separate research from operations or drop the exemption.",
    "law": true,
    "critical": true,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "purpose": [
      "research"
     ]
    }
   },
   {
    "id": "c11",
    "domain": "Lawful basis and purpose",
    "question": "Is each new use checked against the purpose the data was collected for?",
    "cite": "",
    "fix": "Add a written compatibility check before any reuse.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c12",
    "domain": "Notice and consent",
    "question": "Does the notice list the data, the purpose, how to exercise rights and how to complain to the Board?",
    "cite": "Act s.5(1); Rule 3",
    "fix": "Rewrite the notice as a standalone, itemised one.",
    "law": true,
    "critical": true,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "basis": [
      "consent"
     ]
    }
   },
   {
    "id": "c13",
    "domain": "Notice and consent",
    "question": "Is consent free, specific, informed and given by a clear affirmative action, limited to necessary data?",
    "cite": "Act s.6(1)",
    "fix": "Unbundle consent and remove pre-ticked boxes.",
    "law": true,
    "critical": true,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "basis": [
      "consent"
     ]
    }
   },
   {
    "id": "c14",
    "domain": "Notice and consent",
    "question": "Is the notice available in English or any Eighth Schedule language?",
    "cite": "Act ss.5(3), 6(3)",
    "fix": "Translate and test with real users.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "basis": [
      "consent"
     ]
    }
   },
   {
    "id": "c15",
    "domain": "Notice and consent",
    "question": "Is withdrawing consent as easy as giving it?",
    "cite": "Act s.6(4)-(6)",
    "fix": "Add a withdrawal route that also reaches processors.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "basis": [
      "consent"
     ]
    }
   },
   {
    "id": "c16",
    "domain": "Notice and consent",
    "question": "Could you prove, for any one person, that notice was given and consent obtained?",
    "cite": "Act s.6(10)",
    "fix": "Keep time-stamped consent records with notice versions.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "basis": [
      "consent"
     ]
    }
   },
   {
    "id": "c17",
    "domain": "Notice and consent",
    "question": "Have people whose consent predates commencement been sent a notice, or is it planned?",
    "cite": "Act s.5(2)",
    "fix": "Plan a legacy notice campaign.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "basis": [
      "consent"
     ]
    }
   },
   {
    "id": "c18",
    "domain": "Children",
    "question": "Is verifiable parental consent obtained, or a Fourth Schedule exemption documented with its conditions met?",
    "cite": "Act s.9(1), 9(4); Rules 10, 12; Fourth Schedule",
    "fix": "Design parent verification or document the exemption.",
    "law": true,
    "critical": true,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "data": [
      "children"
     ]
    }
   },
   {
    "id": "c19",
    "domain": "Children",
    "question": "Have you ruled out processing likely to harm a child's wellbeing?",
    "cite": "Act s.9(2)",
    "fix": "Do a child-specific harm review.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "data": [
      "children"
     ]
    }
   },
   {
    "id": "c20",
    "domain": "Children",
    "question": "Is there no tracking, behavioural monitoring or targeted advertising of children, unless exempt?",
    "cite": "Act s.9(3), 9(4)",
    "fix": "Switch off tracking or document the exemption.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "data": [
      "children"
     ]
    }
   },
   {
    "id": "c21",
    "domain": "Data quality and minimisation",
    "question": "Are completeness, accuracy and consistency ensured where data drives a decision or is disclosed?",
    "cite": "Act s.8(3)",
    "fix": "Add validation, reconciliation and an error log.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "decisions": [
      "yes"
     ]
    }
   },
   {
    "id": "c22",
    "domain": "Data quality and minimisation",
    "question": "Has every field been justified as necessary for the purpose?",
    "cite": "",
    "fix": "Drop or mask fields you can't justify.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c23",
    "domain": "Security",
    "question": "Is data protected by encryption, obfuscation, masking or tokens?",
    "cite": "Act s.8(5); Rule 6(1)",
    "fix": "Encrypt at rest and in transit; mask identifiers.",
    "law": true,
    "critical": true,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c24",
    "domain": "Security",
    "question": "Is access to systems controlled, down to named roles?",
    "cite": "Rule 6(1)",
    "fix": "Move to role-based access and review it quarterly.",
    "law": true,
    "critical": true,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c25",
    "domain": "Security",
    "question": "Are access logs kept, monitored and reviewed?",
    "cite": "Rule 6(1)",
    "fix": "Turn on logging and assign a reviewer.",
    "law": true,
    "critical": true,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c26",
    "domain": "Security",
    "question": "Do backups and continuity measures exist, and has a restore been tested?",
    "cite": "Rule 6(1)",
    "fix": "Set backup schedules and test restores.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c27",
    "domain": "Security",
    "question": "Are logs and related data kept for at least one year?",
    "cite": "Rules 6(1), 8(3)",
    "fix": "Fix the log retention setting.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c28",
    "domain": "Breach response",
    "question": "Can you tell affected people and the Board about a breach without delay?",
    "cite": "Act s.8(6); Rule 7",
    "fix": "Write an incident plan with names and templates.",
    "law": true,
    "critical": true,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c29",
    "domain": "Breach response",
    "question": "Can you send the Board the detailed breach report within 72 hours?",
    "cite": "Rule 7(2)",
    "fix": "Pre-draft the report and define evidence collection.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c30",
    "domain": "Breach response",
    "question": "Has the breach plan been rehearsed in the last year?",
    "cite": "",
    "fix": "Run a tabletop drill, vendor included.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c31",
    "domain": "Vendors and sharing",
    "question": "Is every processor engaged under a valid contract with security safeguards?",
    "cite": "Act s.8(2); Rule 6(1)",
    "fix": "Sign processing agreements before sharing data.",
    "law": true,
    "critical": true,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "sharing": [
      "vendor",
      "abroad"
     ]
    }
   },
   {
    "id": "c32",
    "domain": "Vendors and sharing",
    "question": "Does the contract bar the vendor from reusing the data or training models on it?",
    "cite": "",
    "fix": "Add no-reuse, deletion and audit clauses.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "sharing": [
      "vendor",
      "abroad"
     ]
    }
   },
   {
    "id": "c33",
    "domain": "Vendors and sharing",
    "question": "Is there a written sharing agreement stating purpose, fields, retention and responsibility?",
    "cite": "",
    "fix": "Sign a data sharing agreement.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "sharing": [
      "department",
      "fiduciary"
     ]
    }
   },
   {
    "id": "c34",
    "domain": "Vendors and sharing",
    "question": "Have transfer restrictions under the Act, Rules and sector law been checked?",
    "cite": "Act s.16; Rule 15",
    "fix": "Map data locations and check current notifications.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "sharing": [
      "abroad"
     ]
    }
   },
   {
    "id": "c35",
    "domain": "Rights and grievances",
    "question": "Is there a grievance route with a published response period of 90 days or less?",
    "cite": "Act ss.8(10), 13; Rule 14",
    "fix": "Publish the route and track response times.",
    "law": true,
    "critical": true,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c36",
    "domain": "Rights and grievances",
    "question": "Can people get a summary of their data and have it corrected or completed?",
    "cite": "Act ss.11, 12; Rule 14",
    "fix": "Build a request and identity check process.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "basis": [
      "consent",
      "s7a"
     ]
    }
   },
   {
    "id": "c37",
    "domain": "Rights and grievances",
    "question": "Can a wrongly excluded person see and fix their record, even where the Act may not require it?",
    "cite": "",
    "fix": "Offer a correction route and hold adverse action meanwhile.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "basis": [
      "s7b",
      "s7c"
     ]
    }
   },
   {
    "id": "c38",
    "domain": "Rights and grievances",
    "question": "Can people nominate someone to exercise their rights on death or incapacity?",
    "cite": "Act s.14; Rule 14",
    "fix": "Add a nomination option.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c39",
    "domain": "Retention",
    "question": "Is there a retention schedule with deletion dates?",
    "cite": "Note: s.17(4) lifts the s.8(7) erasure duty for the State. Other law and Second Schedule standards may still limit retention.",
    "fix": "Set periods per category and automate deletion.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ]
    }
   },
   {
    "id": "c40",
    "domain": "Retention",
    "question": "Is data kept only as long as the purpose or another law needs it?",
    "cite": "Second Schedule",
    "fix": "Justify the period in writing.",
    "law": true,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "basis": [
      "s7b"
     ]
    }
   },
   {
    "id": "c41",
    "domain": "AI and automated decisions",
    "question": "Can a person with real authority overrule the system before harm is done?",
    "cite": "",
    "fix": "Require human review for adverse outcomes.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "decisions": [
      "yes"
     ]
    }
   },
   {
    "id": "c42",
    "domain": "AI and automated decisions",
    "question": "Are affected people told a system was used and how to appeal?",
    "cite": "",
    "fix": "Add a plain-language notice and appeal route.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "decisions": [
      "yes"
     ]
    }
   },
   {
    "id": "c43",
    "domain": "AI and automated decisions",
    "question": "Are error rates tested across groups such as gender, caste category, district and disability?",
    "cite": "",
    "fix": "Test before launch and on a schedule; set a stop threshold.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "decisions": [
      "yes"
     ]
    }
   },
   {
    "id": "c44",
    "domain": "AI and automated decisions",
    "question": "Is training data minimised, pseudonymised and documented?",
    "cite": "",
    "fix": "Document datasets and strip direct identifiers.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "yes",
      "unsure"
     ],
     "purpose": [
      "ai_training"
     ]
    }
   },
   {
    "id": "an1",
    "domain": "Anonymisation claim",
    "question": "Has re-identification risk been tested, including linking with other datasets?",
    "cite": "",
    "fix": "Run and document a re-identification test.",
    "law": false,
    "critical": true,
    "when": {
     "personal": [
      "anonymised"
     ]
    }
   },
   {
    "id": "an2",
    "domain": "Anonymisation claim",
    "question": "Are recipients barred from trying to re-identify people, and are small groups suppressed?",
    "cite": "",
    "fix": "Add a no re-identification clause and suppress small cells.",
    "law": false,
    "critical": false,
    "when": {
     "personal": [
      "anonymised"
     ]
    }
   }
  ],
  "questions": [
   {
    "id": "data",
    "label": "What data is collected?",
    "multi": true,
    "options": {
     "contact": "Name and contact details",
     "identity": "Government ID numbers",
     "health": "Health",
     "financial": "Financial or income",
     "location": "Location",
     "children": "Data about under-18s"
    }
   },
   {
    "id": "personal",
    "label": "Can individuals be identified?",
    "options": {
     "yes": "Yes",
     "anonymised": "No, it's anonymised",
     "no": "No, never about individuals",
     "unsure": "Not sure"
    }
   },
   {
    "id": "source",
    "label": "Where does it come from?",
    "options": {
     "citizens": "Collected from citizens",
     "other_gov": "Another government database",
     "public": "Publicly available sources"
    }
   },
   {
    "id": "purpose",
    "label": "What's the purpose?",
    "options": {
     "benefit": "Deliver a subsidy, benefit, service or licence",
     "function": "Another statutory function",
     "ai_training": "Train a general-purpose AI model",
     "research": "Research or statistics"
    }
   },
   {
    "id": "basis",
    "label": "Which basis do you rely on?",
    "options": {
     "consent": "Consent",
     "s7b": "Benefit or service (s.7(b))",
     "s7c": "State function (s.7(c))",
     "unsure": "Not sure"
    }
   },
   {
    "id": "decisions",
    "label": "Will outputs affect decisions about individuals?",
    "options": {
     "yes": "Yes",
     "no": "No"
    }
   },
   {
    "id": "sharing",
    "label": "Proposed sharing",
    "options": {
     "none": "Stays in the department",
     "department": "Another department",
     "vendor": "Private vendor working for us",
     "fiduciary": "A body using it for its own purposes",
     "abroad": "Stored or processed outside India"
    }
   },
   {
    "id": "retention",
    "label": "Retention",
    "options": {
     "fixed": "Fixed period with deletion",
     "indefinite": "Indefinite"
    }
   },
   {
    "id": "access",
    "label": "Access",
    "options": {
     "role": "Named roles only",
     "broad": "Broad departmental access"
    }
   }
  ],
  "examples": {
   "Pension eligibility screening": {
    "about": "A department wants a vendor's model to flag who still qualifies for a pension.",
    "replies": {
     "c05": "No",
     "c08": "Partly",
     "c22": "Partly",
     "c24": "No",
     "c25": "No",
     "c32": "No",
     "c39": "No",
     "c42": "No",
     "c43": "Don't know"
    },
    "profile": {
     "data": [
      "contact",
      "identity",
      "financial"
     ],
     "personal": "yes",
     "source": "other_gov",
     "purpose": "benefit",
     "basis": "s7b",
     "decisions": "yes",
     "sharing": "vendor",
     "retention": "indefinite",
     "access": "broad"
    }
   },
   "School dropout early warning": {
    "about": "Attendance and address records are linked to predict which children may leave school.",
    "replies": {
     "c09": "Partly",
     "c11": "Don't know",
     "c18": "No",
     "c19": "Don't know",
     "c33": "Partly",
     "c41": "Partly",
     "c43": "No"
    },
    "profile": {
     "data": [
      "contact",
      "children",
      "location"
     ],
     "personal": "yes",
     "source": "other_gov",
     "purpose": "function",
     "basis": "s7c",
     "decisions": "yes",
     "sharing": "department",
     "retention": "fixed",
     "access": "role"
    }
   },
   "Health research dataset": {
    "about": "A hospital hands an 'anonymised' dataset to an outside body for research.",
    "replies": {
     "an1": "No",
     "an2": "Don't know",
     "c07": "No",
     "c10": "Don't know",
     "c33": "No"
    },
    "profile": {
     "data": [
      "health"
     ],
     "personal": "anonymised",
     "source": "other_gov",
     "purpose": "research",
     "basis": "unsure",
     "decisions": "no",
     "sharing": "fiduciary",
     "retention": "fixed",
     "access": "role"
    }
   }
  }
 },
 "rules": [
  {
   "kind": "Needs legal review",
   "title": "Is this personal data at all?",
   "text": "You're unsure. Treat it as personal until someone can show individuals can't be identified, including by linking datasets.",
   "cite": "Act s.2(t)",
   "when": {
    "personal": [
     "unsure"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Anonymisation claim",
   "text": "The Act covers data about identifiable individuals. Test whether re-identification is realistically possible before relying on this.",
   "cite": "Act s.2(t)",
   "when": {
    "personal": [
     "anonymised"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Publicly available data exclusion",
   "text": "The Act excludes data made public by the person themselves, or by someone legally obliged to publish it. Check every source meets that. 'It was online' isn't enough.",
   "cite": "Act s.3(c)(ii)",
   "when": {
    "source": [
     "public"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "A lawful basis is required",
   "text": "Personal data may be processed only for a lawful purpose, with consent or a listed legitimate use.",
   "cite": "Act s.4",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "No clear lawful basis",
   "text": "Don't start processing until you can name the clause you rely on.",
   "cite": "Act ss.4, 6, 7",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "unsure"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "Notice and valid consent",
   "text": "Consent needs a notice and must be free, specific, informed, unconditional and unambiguous, limited to what's necessary, and as easy to withdraw as to give.",
   "cite": "Act ss.5, 6; Rule 3",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "consent"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Is consent really free?",
   "text": "People who need a benefit may not feel able to refuse a government department. Check whether another basis fits better.",
   "cite": "Act s.6(1)",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "consent"
    ],
    "purpose": [
     "benefit"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "State processing standards for benefits and services",
   "text": "Relying on s.7(b) means following the Second Schedule: purpose and necessity limits, reasonable accuracy, limited retention, security, a contact point and accountability.",
   "cite": "Act s.7(b); Rule 5; Second Schedule",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "s7b"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Check the s.7(b) conditions",
   "text": "It applies where the person earlier consented to State processing for a benefit or service, or the data sits in a notified government database. Confirm which.",
   "cite": "Act s.7(b)",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "s7b"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Identify the statutory function",
   "text": "s.7(c) covers State functions under law, or sovereignty and security. Name the provision. A general wish to 'use AI' isn't a function.",
   "cite": "Act s.7(c)",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "s7c"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Purpose may have drifted",
   "text": "Training an AI model is often a new purpose. Check the original basis actually covers it.",
   "cite": "Act ss.4, 6(1), 7",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "purpose": [
     "ai_training"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Research or statistics exemption",
   "text": "The Act doesn't apply to research, archiving or statistics only if no decision about a specific person follows AND the prescribed standards are met.",
   "cite": "Act s.17(2)(b); Rule 16; Second Schedule",
   "when": {
    "purpose": [
     "research"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Research claim conflicts with individual decisions",
   "text": "You've said the system affects decisions about people. The research exemption won't cover that.",
   "cite": "Act s.17(2)(b)",
   "when": {
    "purpose": [
     "research"
    ],
    "decisions": [
     "yes"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "Accuracy and completeness",
   "text": "Where data is used for a decision affecting someone, or disclosed to another data fiduciary, make sure it's complete, accurate and consistent.",
   "cite": "Act s.8(3)",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "decisions": [
     "yes"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "Accuracy when disclosing",
   "text": "Disclosure to another data fiduciary triggers the same accuracy duty.",
   "cite": "Act s.8(3)",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "sharing": [
     "fiduciary",
     "department"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "Processor contract",
   "text": "A vendor may process for you only under a valid contract. You stay responsible.",
   "cite": "Act s.8(1), 8(2); Rule 6",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "sharing": [
     "vendor"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Who decides purpose and means?",
   "text": "If the other body uses the data for its own ends, it's a fiduciary in its own right and needs its own lawful basis.",
   "cite": "Act s.2(i), s.4",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "sharing": [
     "fiduciary",
     "department"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Cross-border transfer",
   "text": "The Centre can restrict transfers to notified countries, and stricter sector laws still apply. Check both.",
   "cite": "Act s.16; Rules 13, 15",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "sharing": [
     "abroad"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "Reasonable security safeguards",
   "text": "Encryption or masking, access control, logs and monitoring, backups, processor clauses. Penalty can reach Rs 250 crore.",
   "cite": "Act s.8(5); Rule 6",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "Breach notification",
   "text": "Tell affected people and the Data Protection Board without delay; give the Board detail within 72 hours unless it allows longer.",
   "cite": "Act s.8(6); Rule 7",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "Keep logs for at least a year",
   "text": "Personal data, traffic data and processing logs must be kept for a minimum of one year for listed purposes.",
   "cite": "Rules 6(1)(e), 8(3)",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Indefinite retention",
   "text": "State bodies are relieved of the s.8(7) erasure duty, but Second Schedule standards (where they apply) still limit retention. Justify this.",
   "cite": "Act s.17(4); Second Schedule",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "retention": [
     "indefinite"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Broad access",
   "text": "Hard to square with access control as a safeguard.",
   "cite": "Rule 6(1)",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "access": [
     "broad"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "Children's data",
   "text": "Verifiable parental consent, and no tracking, behavioural monitoring or targeted ads, subject to prescribed exemptions.",
   "cite": "Act s.9; Rules 10-12; Fourth Schedule",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "data": [
     "children"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Do children's exemptions apply?",
   "text": "Some State functions and benefits are exempted on conditions. Don't assume yours is.",
   "cite": "Rule 12; Fourth Schedule",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "data": [
     "children"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Sector rules for this data",
   "text": "DPDP isn't the whole picture for ID numbers, health or financial data. Check Aadhaar law and sector regulators.",
   "cite": "Act s.38",
   "when": {
    "data": [
     "identity",
     "health",
     "financial"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Has the department been exempted or designated?",
   "text": "Check current notifications: s.17(2)(a) exemption, or Significant Data Fiduciary designation (which adds audits and impact assessments).",
   "cite": "Act ss.10, 17(2)(a)",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "kind": "Proposed safeguard (not law)",
   "title": "Do a data protection impact assessment anyway",
   "text": "The Act requires one only of Significant Data Fiduciaries. For AI on citizen data, do it regardless.",
   "cite": "",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "kind": "Proposed safeguard (not law)",
   "title": "Human review and appeal",
   "text": "Let a named officer review any adverse automated output, and tell the person how to challenge it.",
   "cite": "",
   "when": {
    "decisions": [
     "yes"
    ]
   }
  },
  {
   "kind": "Proposed safeguard (not law)",
   "title": "Test for unequal error rates",
   "text": "Compare errors across gender, district, language and other relevant groups before and after launch.",
   "cite": "",
   "when": {
    "decisions": [
     "yes"
    ]
   }
  },
  {
   "kind": "Proposed safeguard (not law)",
   "title": "Minimise and pseudonymise",
   "text": "Drop fields the model doesn't need. Separate identifiers from training data.",
   "cite": "",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "kind": "Proposed safeguard (not law)",
   "title": "Publish a plain-language register entry",
   "text": "Say what the system does, which data it uses, who built it and who to complain to.",
   "cite": "",
   "when": {}
  },
  {
   "kind": "Legal requirement",
   "title": "Grievance redressal",
   "text": "Give people a readily available grievance route and publish a response period of 90 days or less. They must use it before going to the Board.",
   "cite": "Act ss.8(10), 13; Rule 14",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "Access, correction and erasure rights",
   "text": "These attach to consent and s.7(a). Be ready to give a summary of data and sharing, and to correct it. The s.8(7) and s.12(3) erasure duties don't apply to the State.",
   "cite": "Act ss.11, 12, 17(4)",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "consent",
     "s7a"
    ]
   }
  },
  {
   "kind": "Needs legal review",
   "title": "Statutory access and correction rights may not apply",
   "text": "ss.11 and 12 refer to consent and s.7(a), not s.7(b) or (c). Check other law and scheme rules before telling citizens what they can ask for.",
   "cite": "Act ss.11(1), 12(1)",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "s7b",
     "s7c"
    ]
   }
  },
  {
   "kind": "Proposed safeguard (not law)",
   "title": "Offer access and correction anyway",
   "text": "Someone wrongly excluded from a benefit needs to see and fix the record, whatever the legal basis.",
   "cite": "",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "s7b",
     "s7c"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "Withdrawal of consent",
   "text": "Withdrawing must be as easy as giving. Then stop processing, and make processors stop, unless law requires or authorises it.",
   "cite": "Act s.6(4)-(6)",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "consent"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "You carry the burden of proof",
   "text": "If consent is disputed, the fiduciary has to show that notice was given and consent obtained.",
   "cite": "Act s.6(10)",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "consent"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "Consent collected before commencement",
   "text": "Send notice as soon as reasonably practicable. Processing may continue until consent is withdrawn.",
   "cite": "Act s.5(2)",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "consent"
    ]
   }
  },
  {
   "kind": "Legal requirement",
   "title": "Publish a contact person",
   "text": "Publish who can answer questions about processing.",
   "cite": "Act s.8(9); Rule 9",
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  }
 ],
 "questions": [
  {
   "id": "data",
   "label": "What data is collected?",
   "multi": true,
   "options": {
    "contact": "Name and contact details",
    "identity": "Government ID numbers",
    "health": "Health",
    "financial": "Financial or income",
    "location": "Location",
    "children": "Data about under-18s"
   }
  },
  {
   "id": "personal",
   "label": "Can individuals be identified?",
   "options": {
    "yes": "Yes",
    "anonymised": "No, it's anonymised",
    "no": "No, never about individuals",
    "unsure": "Not sure"
   }
  },
  {
   "id": "source",
   "label": "Where does it come from?",
   "options": {
    "citizens": "Collected from citizens",
    "other_gov": "Another government database",
    "public": "Publicly available sources"
   }
  },
  {
   "id": "purpose",
   "label": "What's the purpose?",
   "options": {
    "benefit": "Deliver a subsidy, benefit, service or licence",
    "function": "Another statutory function",
    "ai_training": "Train a general-purpose AI model",
    "research": "Research or statistics"
   }
  },
  {
   "id": "basis",
   "label": "Which basis do you rely on?",
   "options": {
    "consent": "Consent",
    "s7b": "Benefit or service (s.7(b))",
    "s7c": "State function (s.7(c))",
    "unsure": "Not sure"
   }
  },
  {
   "id": "decisions",
   "label": "Will outputs affect decisions about individuals?",
   "options": {
    "yes": "Yes",
    "no": "No"
   }
  },
  {
   "id": "sharing",
   "label": "Proposed sharing",
   "options": {
    "none": "Stays in the department",
    "department": "Another department",
    "vendor": "Private vendor working for us",
    "fiduciary": "A body using it for its own purposes",
    "abroad": "Stored or processed outside India"
   }
  },
  {
   "id": "retention",
   "label": "Retention",
   "options": {
    "fixed": "Fixed period with deletion",
    "indefinite": "Indefinite"
   }
  },
  {
   "id": "access",
   "label": "Access",
   "options": {
    "role": "Named roles only",
    "broad": "Broad departmental access"
   }
  }
 ],
 "controls": [
  {
   "id": "c01",
   "domain": "Governance",
   "question": "Is it written down who the data fiduciary is, and who only processes on its behalf?",
   "cite": "Act ss.2, 8(1)",
   "fix": "Record roles for every body that touches the data.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c02",
   "domain": "Governance",
   "question": "Are technical and organisational measures in place so the Act is actually followed (named owner, policy, review)?",
   "cite": "Act s.8(4)",
   "fix": "Name an accountable officer and set a review cycle.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c03",
   "domain": "Governance",
   "question": "Is a contact person for data questions published?",
   "cite": "Act s.8(9); Rule 9",
   "fix": "Publish a monitored contact on the website and in notices.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c04",
   "domain": "Governance",
   "question": "Is there a current inventory of the personal data, fields and systems involved?",
   "cite": "",
   "fix": "Build a field-level data inventory.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c05",
   "domain": "Governance",
   "question": "Has someone assessed the privacy impact before launch, with power to stop it?",
   "cite": "Mandatory only for notified Significant Data Fiduciaries (Act s.10; Rule 13)",
   "fix": "Run and sign off an impact assessment.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c06",
   "domain": "Governance",
   "question": "Are staff who handle this data trained on it?",
   "cite": "",
   "fix": "Train by role and keep attendance records.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c07",
   "domain": "Lawful basis and purpose",
   "question": "Is a lawful basis recorded for each purpose?",
   "cite": "Act ss.4, 6, 7",
   "fix": "Create a basis register: purpose, fields, clause.",
   "law": true,
   "critical": true,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c08",
   "domain": "Lawful basis and purpose",
   "question": "Does the processing meet every Second Schedule standard?",
   "cite": "Act s.7(b); Rule 5; Second Schedule",
   "fix": "Check each standard and record the evidence.",
   "law": true,
   "critical": true,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "s7b"
    ]
   }
  },
  {
   "id": "c09",
   "domain": "Lawful basis and purpose",
   "question": "Is the specific statutory function, and the law conferring it, identified?",
   "cite": "Act s.7(c)",
   "fix": "Map each processing step to a section of a law.",
   "law": true,
   "critical": true,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "s7c"
    ]
   }
  },
  {
   "id": "c10",
   "domain": "Lawful basis and purpose",
   "question": "If relying on the research exemption, are the Second Schedule standards met and no individual decisions taken?",
   "cite": "Act s.17(2)(b); Rule 16",
   "fix": "Separate research from operations or drop the exemption.",
   "law": true,
   "critical": true,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "purpose": [
     "research"
    ]
   }
  },
  {
   "id": "c11",
   "domain": "Lawful basis and purpose",
   "question": "Is each new use checked against the purpose the data was collected for?",
   "cite": "",
   "fix": "Add a written compatibility check before any reuse.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c12",
   "domain": "Notice and consent",
   "question": "Does the notice list the data, the purpose, how to exercise rights and how to complain to the Board?",
   "cite": "Act s.5(1); Rule 3",
   "fix": "Rewrite the notice as a standalone, itemised one.",
   "law": true,
   "critical": true,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "consent"
    ]
   }
  },
  {
   "id": "c13",
   "domain": "Notice and consent",
   "question": "Is consent free, specific, informed and given by a clear affirmative action, limited to necessary data?",
   "cite": "Act s.6(1)",
   "fix": "Unbundle consent and remove pre-ticked boxes.",
   "law": true,
   "critical": true,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "consent"
    ]
   }
  },
  {
   "id": "c14",
   "domain": "Notice and consent",
   "question": "Is the notice available in English or any Eighth Schedule language?",
   "cite": "Act ss.5(3), 6(3)",
   "fix": "Translate and test with real users.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "consent"
    ]
   }
  },
  {
   "id": "c15",
   "domain": "Notice and consent",
   "question": "Is withdrawing consent as easy as giving it?",
   "cite": "Act s.6(4)-(6)",
   "fix": "Add a withdrawal route that also reaches processors.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "consent"
    ]
   }
  },
  {
   "id": "c16",
   "domain": "Notice and consent",
   "question": "Could you prove, for any one person, that notice was given and consent obtained?",
   "cite": "Act s.6(10)",
   "fix": "Keep time-stamped consent records with notice versions.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "consent"
    ]
   }
  },
  {
   "id": "c17",
   "domain": "Notice and consent",
   "question": "Have people whose consent predates commencement been sent a notice, or is it planned?",
   "cite": "Act s.5(2)",
   "fix": "Plan a legacy notice campaign.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "consent"
    ]
   }
  },
  {
   "id": "c18",
   "domain": "Children",
   "question": "Is verifiable parental consent obtained, or a Fourth Schedule exemption documented with its conditions met?",
   "cite": "Act s.9(1), 9(4); Rules 10, 12; Fourth Schedule",
   "fix": "Design parent verification or document the exemption.",
   "law": true,
   "critical": true,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "data": [
     "children"
    ]
   }
  },
  {
   "id": "c19",
   "domain": "Children",
   "question": "Have you ruled out processing likely to harm a child's wellbeing?",
   "cite": "Act s.9(2)",
   "fix": "Do a child-specific harm review.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "data": [
     "children"
    ]
   }
  },
  {
   "id": "c20",
   "domain": "Children",
   "question": "Is there no tracking, behavioural monitoring or targeted advertising of children, unless exempt?",
   "cite": "Act s.9(3), 9(4)",
   "fix": "Switch off tracking or document the exemption.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "data": [
     "children"
    ]
   }
  },
  {
   "id": "c21",
   "domain": "Data quality and minimisation",
   "question": "Are completeness, accuracy and consistency ensured where data drives a decision or is disclosed?",
   "cite": "Act s.8(3)",
   "fix": "Add validation, reconciliation and an error log.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "decisions": [
     "yes"
    ]
   }
  },
  {
   "id": "c22",
   "domain": "Data quality and minimisation",
   "question": "Has every field been justified as necessary for the purpose?",
   "cite": "",
   "fix": "Drop or mask fields you can't justify.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c23",
   "domain": "Security",
   "question": "Is data protected by encryption, obfuscation, masking or tokens?",
   "cite": "Act s.8(5); Rule 6(1)",
   "fix": "Encrypt at rest and in transit; mask identifiers.",
   "law": true,
   "critical": true,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c24",
   "domain": "Security",
   "question": "Is access to systems controlled, down to named roles?",
   "cite": "Rule 6(1)",
   "fix": "Move to role-based access and review it quarterly.",
   "law": true,
   "critical": true,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c25",
   "domain": "Security",
   "question": "Are access logs kept, monitored and reviewed?",
   "cite": "Rule 6(1)",
   "fix": "Turn on logging and assign a reviewer.",
   "law": true,
   "critical": true,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c26",
   "domain": "Security",
   "question": "Do backups and continuity measures exist, and has a restore been tested?",
   "cite": "Rule 6(1)",
   "fix": "Set backup schedules and test restores.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c27",
   "domain": "Security",
   "question": "Are logs and related data kept for at least one year?",
   "cite": "Rules 6(1), 8(3)",
   "fix": "Fix the log retention setting.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c28",
   "domain": "Breach response",
   "question": "Can you tell affected people and the Board about a breach without delay?",
   "cite": "Act s.8(6); Rule 7",
   "fix": "Write an incident plan with names and templates.",
   "law": true,
   "critical": true,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c29",
   "domain": "Breach response",
   "question": "Can you send the Board the detailed breach report within 72 hours?",
   "cite": "Rule 7(2)",
   "fix": "Pre-draft the report and define evidence collection.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c30",
   "domain": "Breach response",
   "question": "Has the breach plan been rehearsed in the last year?",
   "cite": "",
   "fix": "Run a tabletop drill, vendor included.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c31",
   "domain": "Vendors and sharing",
   "question": "Is every processor engaged under a valid contract with security safeguards?",
   "cite": "Act s.8(2); Rule 6(1)",
   "fix": "Sign processing agreements before sharing data.",
   "law": true,
   "critical": true,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "sharing": [
     "vendor",
     "abroad"
    ]
   }
  },
  {
   "id": "c32",
   "domain": "Vendors and sharing",
   "question": "Does the contract bar the vendor from reusing the data or training models on it?",
   "cite": "",
   "fix": "Add no-reuse, deletion and audit clauses.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "sharing": [
     "vendor",
     "abroad"
    ]
   }
  },
  {
   "id": "c33",
   "domain": "Vendors and sharing",
   "question": "Is there a written sharing agreement stating purpose, fields, retention and responsibility?",
   "cite": "",
   "fix": "Sign a data sharing agreement.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "sharing": [
     "department",
     "fiduciary"
    ]
   }
  },
  {
   "id": "c34",
   "domain": "Vendors and sharing",
   "question": "Have transfer restrictions under the Act, Rules and sector law been checked?",
   "cite": "Act s.16; Rule 15",
   "fix": "Map data locations and check current notifications.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "sharing": [
     "abroad"
    ]
   }
  },
  {
   "id": "c35",
   "domain": "Rights and grievances",
   "question": "Is there a grievance route with a published response period of 90 days or less?",
   "cite": "Act ss.8(10), 13; Rule 14",
   "fix": "Publish the route and track response times.",
   "law": true,
   "critical": true,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c36",
   "domain": "Rights and grievances",
   "question": "Can people get a summary of their data and have it corrected or completed?",
   "cite": "Act ss.11, 12; Rule 14",
   "fix": "Build a request and identity check process.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "consent",
     "s7a"
    ]
   }
  },
  {
   "id": "c37",
   "domain": "Rights and grievances",
   "question": "Can a wrongly excluded person see and fix their record, even where the Act may not require it?",
   "cite": "",
   "fix": "Offer a correction route and hold adverse action meanwhile.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "s7b",
     "s7c"
    ]
   }
  },
  {
   "id": "c38",
   "domain": "Rights and grievances",
   "question": "Can people nominate someone to exercise their rights on death or incapacity?",
   "cite": "Act s.14; Rule 14",
   "fix": "Add a nomination option.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c39",
   "domain": "Retention",
   "question": "Is there a retention schedule with deletion dates?",
   "cite": "Note: s.17(4) lifts the s.8(7) erasure duty for the State. Other law and Second Schedule standards may still limit retention.",
   "fix": "Set periods per category and automate deletion.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ]
   }
  },
  {
   "id": "c40",
   "domain": "Retention",
   "question": "Is data kept only as long as the purpose or another law needs it?",
   "cite": "Second Schedule",
   "fix": "Justify the period in writing.",
   "law": true,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "basis": [
     "s7b"
    ]
   }
  },
  {
   "id": "c41",
   "domain": "AI and automated decisions",
   "question": "Can a person with real authority overrule the system before harm is done?",
   "cite": "",
   "fix": "Require human review for adverse outcomes.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "decisions": [
     "yes"
    ]
   }
  },
  {
   "id": "c42",
   "domain": "AI and automated decisions",
   "question": "Are affected people told a system was used and how to appeal?",
   "cite": "",
   "fix": "Add a plain-language notice and appeal route.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "decisions": [
     "yes"
    ]
   }
  },
  {
   "id": "c43",
   "domain": "AI and automated decisions",
   "question": "Are error rates tested across groups such as gender, caste category, district and disability?",
   "cite": "",
   "fix": "Test before launch and on a schedule; set a stop threshold.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "decisions": [
     "yes"
    ]
   }
  },
  {
   "id": "c44",
   "domain": "AI and automated decisions",
   "question": "Is training data minimised, pseudonymised and documented?",
   "cite": "",
   "fix": "Document datasets and strip direct identifiers.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "yes",
     "unsure"
    ],
    "purpose": [
     "ai_training"
    ]
   }
  },
  {
   "id": "an1",
   "domain": "Anonymisation claim",
   "question": "Has re-identification risk been tested, including linking with other datasets?",
   "cite": "",
   "fix": "Run and document a re-identification test.",
   "law": false,
   "critical": true,
   "when": {
    "personal": [
     "anonymised"
    ]
   }
  },
  {
   "id": "an2",
   "domain": "Anonymisation claim",
   "question": "Are recipients barred from trying to re-identify people, and are small groups suppressed?",
   "cite": "",
   "fix": "Add a no re-identification clause and suppress small cells.",
   "law": false,
   "critical": false,
   "when": {
    "personal": [
     "anonymised"
    ]
   }
  }
 ],
 "details": {
  "Is this personal data at all?": {
   "ask": [
    "Can anyone be singled out by combining fields?",
    "Who holds the linking keys?"
   ],
   "evidence": [
    "Identifiability assessment"
   ],
   "penalty": ""
  },
  "Anonymisation claim": {
   "ask": [
    "Who could re-identify, and with what other data?",
    "Are small groups suppressed?"
   ],
   "evidence": [
    "Anonymisation method and re-identification test"
   ],
   "penalty": ""
  },
  "Publicly available data exclusion": {
   "ask": [
    "Who made it public, and were they the person or legally bound to?"
   ],
   "evidence": [
    "Source-by-source provenance log"
   ],
   "penalty": ""
  },
  "A lawful basis is required": {
   "ask": [
    "Which clause, for which field, for which purpose?"
   ],
   "evidence": [
    "Basis register"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "No clear lawful basis": {
   "ask": [
    "What would we tell a citizen who asked why we have this?"
   ],
   "evidence": [
    "Written legal opinion"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "Notice and valid consent": {
   "ask": [
    "Does the notice itemise data and purpose?",
    "Is it offered in English or an Eighth Schedule language?"
   ],
   "evidence": [
    "Notice versions",
    "Consent logs"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "Is consent really free?": {
   "ask": [
    "What happens to someone who says no?"
   ],
   "evidence": [
    "Alternative route for people who refuse"
   ],
   "penalty": ""
  },
  "State processing standards for benefits and services": {
   "ask": [
    "Is every field needed for this benefit?",
    "Has the person been told, with a contact?"
   ],
   "evidence": [
    "Second Schedule checklist"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "Check the s.7(b) conditions": {
   "ask": [
    "Was there earlier consent, or which notified database is it?"
   ],
   "evidence": [
    "Consent record or notification reference"
   ],
   "penalty": ""
  },
  "Identify the statutory function": {
   "ask": [
    "Which Act or rule, and which section?"
   ],
   "evidence": [
    "Function-to-processing map"
   ],
   "penalty": ""
  },
  "Purpose may have drifted": {
   "ask": [
    "Would the citizen expect this use?",
    "Can a narrower model or synthetic data do the job?"
   ],
   "evidence": [
    "Compatibility note"
   ],
   "penalty": ""
  },
  "Research or statistics exemption": {
   "ask": [
    "Can any output flow back to a named person?"
   ],
   "evidence": [
    "Separation controls between research and operations"
   ],
   "penalty": ""
  },
  "Research claim conflicts with individual decisions": {
   "ask": [
    "Which outputs touch individuals?"
   ],
   "evidence": [
    "Redrawn purpose statement"
   ],
   "penalty": ""
  },
  "Accuracy and completeness": {
   "ask": [
    "How stale can a record be?",
    "Who fixes a mismatch across databases?"
   ],
   "evidence": [
    "Data quality checks",
    "Error log"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "Accuracy when disclosing": {
   "ask": [
    "What do we verify before sending?"
   ],
   "evidence": [
    "Pre-transfer checks"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "Processor contract": {
   "ask": [
    "Can the vendor reuse data or train on it?",
    "Sub-processors? Deletion and audit rights?"
   ],
   "evidence": [
    "Signed data processing agreement"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "Who decides purpose and means?": {
   "ask": [
    "Who chose the fields and the use?"
   ],
   "evidence": [
    "Role allocation and data sharing agreement"
   ],
   "penalty": ""
  },
  "Cross-border transfer": {
   "ask": [
    "Where do backups, support staff and model APIs sit?"
   ],
   "evidence": [
    "Data location map"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "Reasonable security safeguards": {
   "ask": [
    "Who can export the whole dataset?",
    "When did we last test restore?"
   ],
   "evidence": [
    "Access reviews",
    "Logs",
    "Backup tests"
   ],
   "penalty": "Up to Rs 250 crore"
  },
  "Breach notification": {
   "ask": [
    "Who decides it's a breach at 2 am?",
    "Does the vendor's contract make them tell us fast enough?"
   ],
   "evidence": [
    "Incident runbook and drill record"
   ],
   "penalty": "Up to Rs 200 crore"
  },
  "Keep logs for at least a year": {
   "ask": [
    "Can we reconstruct who saw a record?"
   ],
   "evidence": [
    "Retention schedule"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "Grievance redressal": {
   "ask": [
    "Can someone without a smartphone complain?"
   ],
   "evidence": [
    "Grievance register and response times"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "Access, correction and erasure rights": {
   "ask": [
    "How do we verify the requester without collecting more data?"
   ],
   "evidence": [
    "Request log"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "Statutory access and correction rights may not apply": {
   "ask": [
    "Does RTI, scheme law or a citizen charter give a route?"
   ],
   "evidence": [
    "Legal note on available remedies"
   ],
   "penalty": ""
  },
  "Offer access and correction anyway": {
   "ask": [
    "How long does a fix take, and is the benefit held meanwhile?"
   ],
   "evidence": [
    "Correction procedure"
   ],
   "penalty": ""
  },
  "Withdrawal of consent": {
   "ask": [
    "Does withdrawal reach vendors and training sets?"
   ],
   "evidence": [
    "Withdrawal workflow test"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "You carry the burden of proof": {
   "ask": [
    "Could we produce one person's consent today?"
   ],
   "evidence": [
    "Time-stamped consent records"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "Consent collected before commencement": {
   "ask": [
    "Which old records rest on consent?"
   ],
   "evidence": [
    "Legacy notice campaign record"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "Publish a contact person": {
   "ask": [
    "Is the contact monitored?"
   ],
   "evidence": [
    "Published page"
   ],
   "penalty": "Up to Rs 50 crore (any other breach)"
  },
  "Indefinite retention": {
   "ask": [
    "What breaks if we delete after three years?"
   ],
   "evidence": [
    "Written justification and review date"
   ],
   "penalty": ""
  },
  "Broad access": {
   "ask": [
    "Which roles truly need row-level data?"
   ],
   "evidence": [
    "Role matrix"
   ],
   "penalty": "Up to Rs 250 crore (safeguards)"
  },
  "Children's data": {
   "ask": [
    "How do we know the age and verify the parent?"
   ],
   "evidence": [
    "Consent verification design"
   ],
   "penalty": "Up to Rs 200 crore"
  },
  "Do children's exemptions apply?": {
   "ask": [
    "Which Fourth Schedule entry, and are its conditions met?"
   ],
   "evidence": [
    "Exemption note"
   ],
   "penalty": ""
  },
  "Sector rules for this data": {
   "ask": [
    "Which regulator or statute is stricter?"
   ],
   "evidence": [
    "Sector law map"
   ],
   "penalty": ""
  },
  "Has the department been exempted or designated?": {
   "ask": [
    "What has been notified as of today?"
   ],
   "evidence": [
    "Dated notification search"
   ],
   "penalty": "SDF duties: up to Rs 150 crore"
  },
  "Do a data protection impact assessment anyway": {
   "ask": [
    "Who can stop the project on the findings?"
   ],
   "evidence": [
    "Signed assessment"
   ],
   "penalty": ""
  },
  "Human review and appeal": {
   "ask": [
    "Does the reviewer have time and authority to overrule?"
   ],
   "evidence": [
    "Override rate",
    "Appeal log"
   ],
   "penalty": ""
  },
  "Test for unequal error rates": {
   "ask": [
    "What gap would make us pause?"
   ],
   "evidence": [
    "Test results by group"
   ],
   "penalty": ""
  },
  "Minimise and pseudonymise": {
   "ask": [
    "What happens if we drop this field?"
   ],
   "evidence": [
    "Field-by-field justification"
   ],
   "penalty": ""
  },
  "Publish a plain-language register entry": {
   "ask": [
    "Would a citizen understand it?"
   ],
   "evidence": [
    "Public register page"
   ],
   "penalty": ""
  }
 },
 "scenarios": {
  "Blank": {},
  "Pension eligibility screening": {
   "data": [
    "contact",
    "identity",
    "financial"
   ],
   "personal": "yes",
   "source": "other_gov",
   "purpose": "benefit",
   "basis": "s7b",
   "decisions": "yes",
   "sharing": "vendor",
   "retention": "indefinite",
   "access": "broad"
  },
  "School dropout early warning": {
   "data": [
    "contact",
    "children",
    "location"
   ],
   "personal": "yes",
   "source": "other_gov",
   "purpose": "function",
   "basis": "s7c",
   "decisions": "yes",
   "sharing": "department",
   "retention": "fixed",
   "access": "role"
  },
  "Health research dataset": {
   "data": [
    "health"
   ],
   "personal": "anonymised",
   "source": "other_gov",
   "purpose": "research",
   "basis": "unsure",
   "decisions": "no",
   "sharing": "fiduciary",
   "retention": "fixed",
   "access": "role"
  }
 },
 "reportCss": "body{font:15px/1.55 Georgia,serif;color:#2E1C18;max-width:860px;margin:40px auto;padding:0 24px}\nh1,h2{font-family:system-ui,sans-serif;color:#2E1C18}h2{margin-top:36px;border-bottom:2px solid #2E1C18}\ntable{width:100%;border-collapse:collapse;font:13px system-ui,sans-serif}td,th{border-bottom:1px solid #ddd;padding:7px;text-align:left;vertical-align:top}\n.verdict{font:600 24px system-ui;background:#EDE2D0;border-left:6px solid #2E1C18;padding:16px 20px}\n.bar{background:#e8e4da;height:10px;width:220px}.bar i{display:block;height:10px;background:#2E1C18}\nsmall{color:#6E5A50}@media print{body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}tr{break-inside:avoid}}",
 "cats": {
  "Children under 18": {
   "group": "Children and capacity",
   "name": "Children under 18",
   "law": "DPDP Act s.9; Rules 10, 12",
   "checked": "yes",
   "questions": [
    [
     "Is verifiable parental consent in place, or an exemption documented with its conditions met?",
     true
    ],
    [
     "How is age established before the data is processed?",
     true
    ],
    [
     "Is tracking, behavioural monitoring and targeted advertising switched off unless exempt?",
     true
    ],
    [
     "Have you assessed whether the use could harm a child's wellbeing?",
     false
    ],
    [
     "What happens to the data and consent when the child turns 18?",
     false
    ]
   ]
  },
  "Persons with disability who have a lawful guardian": {
   "group": "Children and capacity",
   "name": "Persons with disability who have a lawful guardian",
   "law": "DPDP Act s.9(1) as clarified in 2026; Rule 11",
   "checked": "yes",
   "questions": [
    [
     "Is the guardian's appointment by a court or competent authority verified?",
     true
    ],
    [
     "Is verifiable guardian consent obtained where consent is the basis?",
     true
    ],
    [
     "Can the person with disability still be heard and complain directly?",
     false
    ]
   ]
  },
  "Child victims, witnesses or children in conflict with law": {
   "group": "Children and capacity",
   "name": "Child victims, witnesses or children in conflict with law",
   "law": "JJ Act s.74; POCSO s.23",
   "checked": "yes",
   "questions": [
    [
     "Is every detail that could identify the child (name, address, school, family) removed from anything published?",
     true
    ],
    [
     "Is access limited to officials who need it for the case?",
     true
    ],
    [
     "Are small-area or small-count tables suppressed?",
     true
    ]
   ]
  },
  "HIV or AIDS status": {
   "group": "Health",
   "name": "HIV or AIDS status",
   "law": "HIV and AIDS (Prevention and Control) Act 2017, ss.5, 8, 11",
   "checked": "yes",
   "questions": [
    [
     "Is informed consent recorded for any disclosure, or a statutory exception identified?",
     true
    ],
    [
     "Are the data protection measures for HIV records in place?",
     true
    ],
    [
     "Is HIV status kept out of general-purpose extracts, IDs and file names?",
     true
    ],
    [
     "Can staff tell a lawful disclosure from an unlawful one?",
     false
    ]
   ]
  },
  "Mental health": {
   "group": "Health",
   "name": "Mental health",
   "law": "Mental Healthcare Act 2017, s.23",
   "checked": "yes",
   "questions": [
    [
     "Is every disclosure within consent or a listed exception?",
     true
    ],
    [
     "Are mental health fields separated from general health records?",
     true
    ],
    [
     "Is linkage with employment, police or welfare data blocked unless lawful?",
     false
    ]
   ]
  },
  "Pregnancy, abortion and reproductive health": {
   "group": "Health",
   "name": "Pregnancy, abortion and reproductive health",
   "law": "MTP Act s.5A; PC&PNDT law",
   "checked": "no",
   "questions": [
    [
     "Is a woman's identity protected from anyone not authorised by law?",
     true
    ],
    [
     "Are facility-level and village-level figures safe from singling people out?",
     true
    ],
    [
     "Is access by family members or employers prevented?",
     false
    ]
   ]
  },
  "Other health records, disease and insurance": {
   "group": "Health",
   "name": "Other health records, disease and insurance",
   "law": "DPDP Act; sector health rules",
   "checked": "no",
   "questions": [
    [
     "Is clinical access separated from administrative and analytics access?",
     false
    ],
    [
     "Are identifiers removed or tokenised before research or analytics use?",
     true
    ],
    [
     "Is sharing with insurers or private providers covered by a clear basis?",
     false
    ]
   ]
  },
  "Genetic data": {
   "group": "Health",
   "name": "Genetic data",
   "law": "No single statute listed; high harm by our judgement",
   "checked": "no",
   "questions": [
    [
     "Is the effect on relatives, who never agreed, assessed?",
     true
    ],
    [
     "Is raw genetic data kept apart from identity?",
     true
    ]
   ]
  },
  "Aadhaar numbers or Aadhaar authentication": {
   "group": "Identity and biometrics",
   "name": "Aadhaar numbers or Aadhaar authentication",
   "law": "Aadhaar Act s.29; Sharing of Information Regulations",
   "checked": "yes",
   "questions": [
    [
     "Are Aadhaar numbers never published, displayed or posted?",
     true
    ],
    [
     "Is use limited to the purpose the person was told about?",
     true
    ],
    [
     "Are numbers masked or replaced by tokens or a reference vault?",
     true
    ],
    [
     "Is there an alternative for people who can't authenticate?",
     false
    ]
   ]
  },
  "Biometrics (fingerprint, iris, face, voice)": {
   "group": "Identity and biometrics",
   "name": "Biometrics (fingerprint, iris, face, voice)",
   "law": "Aadhaar Act s.29 for core biometrics; DPDP Act",
   "checked": "yes",
   "questions": [
    [
     "Is Aadhaar core biometric information never shared or reused?",
     true
    ],
    [
     "Is there a non-biometric route when matching fails?",
     true
    ],
    [
     "Are templates encrypted and deleted on schedule?",
     false
    ]
   ]
  },
  "Other government IDs (PAN, voter, passport, ration, licence)": {
   "group": "Identity and biometrics",
   "name": "Other government IDs (PAN, voter, passport, ration, licence)",
   "law": "DPDP Act; issuing statute",
   "checked": "no",
   "questions": [
    [
     "Are IDs masked in exports and screens?",
     true
    ],
    [
     "Is each ID actually necessary, or just collected out of habit?",
     false
    ]
   ]
  },
  "Caste, Scheduled Caste or Tribe status": {
   "group": "Social identity and belief",
   "name": "Caste, Scheduled Caste or Tribe status",
   "law": "High harm by our judgement; check scheme and state rules",
   "checked": "no",
   "questions": [
    [
     "Is collection tied to a legal entitlement or mandate?",
     true
    ],
    [
     "Are results checked so they can't be used to exclude or target?",
     true
    ],
    [
     "Are small groups suppressed in published tables?",
     false
    ]
   ]
  },
  "Religion, belief or political opinion": {
   "group": "Social identity and belief",
   "name": "Religion, belief or political opinion",
   "law": "High harm by our judgement",
   "checked": "no",
   "questions": [
    [
     "Is there a clear legal need to collect this at all?",
     true
    ],
    [
     "Is profiling or voter targeting with it blocked?",
     true
    ]
   ]
  },
  "Sexual orientation or gender identity": {
   "group": "Social identity and belief",
   "name": "Sexual orientation or gender identity",
   "law": "Transgender Persons Act 2019; DPDP Act",
   "checked": "no",
   "questions": [
    [
     "Is disclosure optional and controlled by the person?",
     true
    ],
    [
     "Is previous name or gender protected from casual access?",
     true
    ],
    [
     "Is it excluded from linkage by default?",
     false
    ]
   ]
  },
  "Indigenous and tribal communities": {
   "group": "Social identity and belief",
   "name": "Indigenous and tribal communities",
   "law": "Forest rights and local laws; group harm is our judgement",
   "checked": "no",
   "questions": [
    [
     "Has harm to the community, not only individuals, been assessed?",
     false
    ],
    [
     "Were community institutions consulted where required?",
     false
    ]
   ]
  },
  "Survivors of sexual offences": {
   "group": "Safety and justice",
   "name": "Survivors of sexual offences",
   "law": "BNS s.72; BNSS and court directions",
   "checked": "yes",
   "questions": [
    [
     "Is anything that could reveal identity barred from publication?",
     true
    ],
    [
     "Are location and time details generalised?",
     true
    ],
    [
     "Is every access logged and reviewed?",
     true
    ]
   ]
  },
  "Trafficking, domestic violence or workplace harassment complaints": {
   "group": "Safety and justice",
   "name": "Trafficking, domestic violence or workplace harassment complaints",
   "law": "PWDVA; POSH Act s.16; other laws",
   "checked": "no",
   "questions": [
    [
     "Is the person's address hidden from the alleged abuser, including through family records?",
     true
    ],
    [
     "Is complainant identity restricted to the handling committee or officers?",
     true
    ],
    [
     "Is there a safe way to contact the person?",
     false
    ]
   ]
  },
  "Criminal records, police, prisoners": {
   "group": "Safety and justice",
   "name": "Criminal records, police, prisoners",
   "law": "Criminal procedure and prison rules; DPDP s.17(1)(c)",
   "checked": "no",
   "questions": [
    [
     "Are accused, convicted and acquitted people clearly distinguished?",
     true
    ],
    [
     "Are outdated or overturned records corrected?",
     true
    ],
    [
     "Is predictive use on individuals reviewed for bias?",
     false
    ]
   ]
  },
  "Witnesses and whistleblowers": {
   "group": "Safety and justice",
   "name": "Witnesses and whistleblowers",
   "law": "Whistle Blowers Protection Act 2014; witness protection scheme",
   "checked": "no",
   "questions": [
    [
     "Is identity held separately from the complaint content?",
     true
    ],
    [
     "Could metadata or document properties reveal who reported?",
     true
    ]
   ]
  },
  "Income, poverty status and welfare beneficiaries": {
   "group": "Money and livelihood",
   "name": "Income, poverty status and welfare beneficiaries",
   "law": "DPDP s.7(b); Rules Second Schedule",
   "checked": "yes",
   "questions": [
    [
     "Do published beneficiary lists show only what the scheme law requires?",
     true
    ],
    [
     "Can a wrongly excluded person get it fixed quickly?",
     true
    ],
    [
     "Are bank details and phone numbers kept out of public lists?",
     false
    ]
   ]
  },
  "Bank, credit and tax": {
   "group": "Money and livelihood",
   "name": "Bank, credit and tax",
   "law": "Credit information and tax confidentiality law; RBI rules",
   "checked": "no",
   "questions": [
    [
     "Is sector law checked for limits on disclosure?",
     true
    ],
    [
     "Are account details tokenised outside payment systems?",
     true
    ]
   ]
  },
  "Employment, wages and migrant workers": {
   "group": "Money and livelihood",
   "name": "Employment, wages and migrant workers",
   "law": "Labour laws; DPDP Act",
   "checked": "no",
   "questions": [
    [
     "Can an employer see data that could be used against the worker?",
     false
    ],
    [
     "Are inter-state transfers covered by a stated purpose?",
     false
    ]
   ]
  },
  "Land, property and assets": {
   "group": "Money and livelihood",
   "name": "Land, property and assets",
   "law": "State land record laws",
   "checked": "no",
   "questions": [
    [
     "Is it clear which fields are public by law and which only look public?",
     true
    ],
    [
     "Are mutation errors correctable with a trail?",
     false
    ]
   ]
  },
  "Birth, death and marriage records": {
   "group": "Life records and movement",
   "name": "Birth, death and marriage records",
   "law": "Registration of Births and Deaths Act 1969",
   "checked": "no",
   "questions": [
    [
     "Are cause of death and parentage restricted?",
     true
    ],
    [
     "Are adoption and name changes protected?",
     false
    ]
   ]
  },
  "Location, mobility and CCTV": {
   "group": "Life records and movement",
   "name": "Location, mobility and CCTV",
   "law": "DPDP Act",
   "checked": "no",
   "questions": [
    [
     "Is location coarsened to what the purpose needs?",
     true
    ],
    [
     "Is continuous tracking justified and time limited?",
     true
    ]
   ]
  },
  "Phone numbers, call and internet records": {
   "group": "Life records and movement",
   "name": "Phone numbers, call and internet records",
   "law": "Telecom and IT law",
   "checked": "no",
   "questions": [
    [
     "Is there lawful authority for any traffic or content data?",
     true
    ],
    [
     "Are phone numbers barred from being used as a silent linking key?",
     false
    ]
   ]
  },
  "Education records": {
   "group": "Life records and movement",
   "name": "Education records",
   "law": "DPDP Act; education rules",
   "checked": "no",
   "questions": [
    [
     "Are marks and disciplinary records hidden from public lists?",
     false
    ],
    [
     "Are students' identifiers protected in published results?",
     true
    ]
   ]
  },
  "Census or official statistics returns": {
   "group": "Statistics",
   "name": "Census or official statistics returns",
   "law": "Census Act 1948 s.15; Collection of Statistics Act 2008 s.9",
   "checked": "no",
   "questions": [
    [
     "Are individual returns kept from any non-statistical or enforcement use?",
     true
    ],
    [
     "Is disclosure control applied before any table or microdata release?",
     true
    ],
    [
     "Are linking keys held by a separate custodian?",
     false
    ]
   ]
  }
 },
 "acts": {
  "Train or fine-tune an AI model": {
   "name": "Train or fine-tune an AI model",
   "questions": [
    [
     "Can the model reproduce anyone's personal data?",
     true
    ],
    [
     "Is every training source documented with its lawful basis?",
     false
    ],
    [
     "Can a person's data be removed or suppressed from future versions?",
     false
    ],
    [
     "Is the model barred from uses outside the stated purpose?",
     false
    ]
   ]
  },
  "Automated eligibility, scoring or profiling": {
   "name": "Automated eligibility, scoring or profiling",
   "questions": [
    [
     "Does a person with authority review adverse outcomes before they take effect?",
     true
    ],
    [
     "Can the affected person learn why and appeal?",
     true
    ],
    [
     "Are error rates compared across groups?",
     false
    ],
    [
     "Is there a tested way to switch it off?",
     false
    ]
   ]
  },
  "Link or merge datasets": {
   "name": "Link or merge datasets",
   "questions": [
    [
     "Is linkage justified for this purpose, not merely possible?",
     true
    ],
    [
     "Is the combined dataset re-classified? It is usually more sensitive than its parts.",
     true
    ],
    [
     "Are linking keys protected and separately held?",
     false
    ]
   ]
  },
  "Publish as open data": {
   "name": "Publish as open data",
   "questions": [
    [
     "Is direct identification removed?",
     true
    ],
    [
     "Is re-identification tested, including against other public data?",
     true
    ],
    [
     "Are small counts suppressed?",
     true
    ],
    [
     "Is there a way to withdraw or correct a release?",
     false
    ]
   ]
  },
  "Share with a private party or researcher": {
   "name": "Share with a private party or researcher",
   "questions": [
    [
     "Is there a signed agreement naming purpose, fields, duration and deletion?",
     true
    ],
    [
     "Is re-identification and onward sharing banned?",
     true
    ],
    [
     "Can you audit the recipient?",
     false
    ]
   ]
  },
  "Move to an archive": {
   "name": "Move to an archive",
   "questions": [
    [
     "Does the privacy label travel with the dataset?",
     true
    ],
    [
     "Are access rules at the archive at least as strict as at the source?",
     true
    ],
    [
     "Is there a review date instead of \"keep forever\"?",
     false
    ],
    [
     "Are legacy and scanned files checked for identifiers?",
     false
    ]
   ]
  },
  "Surveillance, enforcement or tracking people": {
   "name": "Surveillance, enforcement or tracking people",
   "questions": [
    [
     "Is there a law authorising it, not just an office order?",
     true
    ],
    [
     "Is it necessary and proportionate to a named aim?",
     true
    ],
    [
     "Is there independent oversight?",
     false
    ]
   ]
  },
  "Store or process outside India": {
   "name": "Store or process outside India",
   "questions": [
    [
     "Are transfer restrictions under DPDP and sector law checked?",
     true
    ],
    [
     "Do you know where backups and support access sit?",
     false
    ]
   ]
  }
 },
 "bases": {
  "consent": "Consent",
  "s7a": "Voluntarily provided (s.7(a))",
  "s7b": "Benefit or service (s.7(b))",
  "s7c": "State function (s.7(c))",
  "unsure": "Not sure"
 }
};
