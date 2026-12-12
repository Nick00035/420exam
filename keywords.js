// Practice question number | term | definition. Numbers refer to the unshuffled bank.
const terms = `
2|Crime|An act or omission prohibited by criminal law.
1|Deviance|Behavior that violates a social norm. What counts as deviant can vary by group.
9|Subculture|A group within a larger culture that shares distinctive values, rituals or language.
8|Sociology|The study of social relationships, institutions and patterns of group behavior.
7|Criminology|The study of crime, offending, victimization and social responses to crime.
10|Psychology|The study of mental processes and behavior at the individual level.
6|Usable security|The study of how design affects people’s ability to make secure choices.
11|Wall’s typology|Four categories based on the nature of the offense. They cover trespass, deception, obscenity and violence.
12|Cyber-trespass|Crossing a computer system’s established boundaries without authorization.
11|Cyber-deception|Using deception online to obtain money, property or another benefit. Wall includes theft and fraud here.
13|Cyber-violence|Wall’s category for harmful online conduct such as threats and harassment.
14|Cyber-porn / obscenity|Wall’s category for offenses involving sexually explicit material.
16|Cyber-enabled crime|A traditional offense whose reach, speed or scale changes through technology.
17|Cyber-dependent crime|An offense that requires computing technology. The computer serves as both means and target.
21|Theory|An explanation of why concepts are related, based on patterns researchers observe.
25|Logical consistency|The assumptions and conclusions of a theory fit together without contradiction.
24|Scope|The range of people, settings and behaviors a theory can explain.
23|Parsimony|Explaining a pattern with as few unnecessary assumptions as possible.
21|Testability / falsifiability|It must be possible to identify evidence that would show a theory is wrong.
22|Empirical validity|The extent to which findings from actual studies support the theory’s predictions.
25|Usefulness|How well a theory guides real decisions about crime, policy or prevention.
48|Merton’s strain theory|A gap between culturally valued goals and access to legitimate ways of reaching them creates pressure at the societal level.
30|Conformity|Accepting conventional goals and using approved means to reach them.
26|Innovation|Keeping conventional goals while using disapproved means to reach them.
27|Ritualism|Following the approved routine while lowering or giving up the original success goal.
29|Retreatism|Rejecting conventional goals and means and withdrawing without replacing them.
28|Rebellion|Rejecting existing goals and means and proposing alternatives to both.
47|General strain theory (GST)|Agnew explains how blocked goals, losses and harmful experiences can produce negative emotions and pressure to offend.
32|Blocked goal|Failing or expecting to fail to achieve a valued outcome.
31|Loss of a positive stimulus|Losing or facing the loss of something valued that a person already has.
33|Negative stimulus|An unwanted condition introduced into someone’s life, such as persistent harassment.
39|Objective strain|A condition that most people in a particular group would dislike.
38|Subjective strain|A condition the individual experiencing it finds upsetting.
36|Vicarious strain|Distress related to what happens to another person.
37|Anticipated strain|Distress about a negative experience someone expects in the future.
46|Self-control theory|Gottfredson and Hirschi link low self-control to impulsive choices that favor immediate gratification over future consequences.
41|Big Five (OCEAN)|Openness, conscientiousness, extraversion, agreeableness and neuroticism.
43|Openness|Curiosity about new ideas and experiences.
41|Conscientiousness|A tendency to plan, follow through and act responsibly.
45|Extraversion|A tendency to seek social interaction and stimulation.
44|Agreeableness|A tendency toward cooperation, trust and consideration for others.
42|Neuroticism|A tendency to experience anxiety and other negative emotions.
45|Eysenck’s PEN model|Psychoticism, extraversion and neuroticism. Psychoticism refers here to traits such as aggressiveness and self-centeredness.
51|Social learning theory|Akers explains learned behavior through association, definitions, imitation and differential reinforcement.
73|Differential association|Sutherland emphasizes learning behavior and its justifications through interactions with close contacts.
52|Definitions|In Akers’ theory, beliefs about when an action is acceptable, desirable or wrong.
53|Imitation|Reproducing a behavior after observing a model perform it.
54|Differential reinforcement|How the balance of actual or expected rewards and punishments shapes future behavior.
56|Vicarious reinforcement|Seeing someone else rewarded for a behavior can encourage the observer to perform it.
57|Direct reinforcement|A consequence of your own behavior makes you more likely to repeat it.
60|Observational learning|Bandura’s Bobo doll studies illustrate that people can learn behaviors by watching others.
58|Self-efficacy|Confidence in your ability to perform an action.
59|Outcome expectation|A belief about what will happen if you perform an action.
75|Neutralization and drift|Sykes and Matza explain how people temporarily excuse rule breaking while retaining conventional values.
65|Denial of responsibility|Claiming outside forces left the person no choice.
61|Denial of injury|Claiming that the act caused no real harm.
62|Denial of the victim|Claiming the target deserved the harm or had no legitimate claim to protection.
63|Condemnation of the condemners|Shifting attention from the act to alleged hypocrisy among the critics.
64|Appeal to higher loyalties|Justifying misconduct by putting obligations to a group above ordinary rules.
66|Moral disengagement|Bandura’s account of how people avoid self-condemnation for violating their moral standards.
66|Euphemistic labeling|Using softer language to make harmful conduct sound acceptable.
67|Advantageous comparison|Making misconduct seem minor by comparing it with something worse.
68|Displacement of responsibility|Placing responsibility on an authority who issued an order.
69|Diffusion of responsibility|Dividing responsibility among group members so each feels less accountable.
70|Moral justification|Presenting a harmful action as serving a worthy purpose.
78|Routine activity theory (RAT)|Cohen and Felson describe the convergence of a motivated offender and a suitable target without a capable guardian.
76|Capable guardian|A person or protective measure that can prevent an offense in a particular situation.
77|Suitable target|A person or object that an offender considers attractive and accessible.
78|Motivated offender|A person willing to commit the offense when an opportunity arises.
81|Situational crime prevention (SCP)|Change the immediate setting to increase effort or risk, reduce rewards or provocations, or remove excuses.
82|Increase risks|Make it more likely that someone will detect an offense.
83|Reduce rewards|Reduce the benefits an offender expects to gain.
84|Reduce provocations|Limit triggers such as frustration or conflict that may encourage an offense.
85|Remove excuses|Clarify rules and expectations so people have fewer justifications for misconduct.
86|Deterrence|The prospect or experience of consequences discourages offending.
87|Certainty|The perceived likelihood that a violation will lead to punishment.
86|Celerity|How quickly a consequence follows the offense.
88|Severity|How harsh the punishment is.
89|General deterrence|A sanction discourages others who see or hear about it.
79|Specific deterrence|A sanction discourages the person who received it from offending again.
91|NIBRS|The National Incident-Based Reporting System collects detailed incident data from participating law enforcement agencies.
92|NCVS|The National Crime Victimization Survey asks people about victimizations, including incidents they never reported to police.
93|IC3|The FBI’s Internet Crime Complaint Center receives reports of suspected internet crimes.
94|Offender self-report|A survey in which respondents report their own offending.
96|Dark figure of crime|Offenses missing from official records because they go undetected or unreported.
97|Recall error|A respondent misremembers an event, its details or when it occurred.
98|Selection bias|How participants enter a sample causes systematic differences from the population being studied.
95|Double counting|Counting a single incident multiple times, such as across overlapping reporting systems.
99|Classification inconsistency|Different labels for similar cases distort comparisons between data sources.
101|Phone phreaking|Historical exploration and manipulation of telephone systems.
102|Hacker ethic|Early community values such as curiosity, open information and respect for technical skill.
104|Crime as a service|A market in which providers sell or rent capabilities that customers can use to commit crimes.
106|Rogers’ hacker typology|A framework that distinguishes hacker roles using factors including skill, motivation and organizational position.
106|Newcomer|A novice who relies on existing tools with limited understanding of them.
107|Coder|In Rogers’ typology, someone whose role centers on developing programs.
108|Old guard hacker|Someone motivated mainly by intellectual challenge and exploration.
109|Internal|Someone acting from within the affected organization.
110|Professional criminal|An offender motivated primarily by financial gain.
111|Phantom debt collection|Demanding payment for a debt the target does not owe.
112|Employment fraud|A scam based on a false promise of work or job placement.
113|Prize or grant fraud|A scam in which a fictitious award is used to obtain payment or information.
114|Products and services fraud|Taking payment for goods or services the seller misrepresents or never intends to deliver.
117|Charity fraud|Using a false charitable appeal to obtain donations.
118|Relationship or trust fraud|Exploiting a personal bond to persuade someone to provide money or resources.
119|Investment fraud|Obtaining money through a deceptive promise of financial returns.
116|Pig butchering|A long-term scam combining relationship or trust fraud with pressure to make increasingly large investments.
121|Social proof|Using other people’s apparent choices or approval as a guide to what to do.
122|Commitment and consistency|Pressure to make later choices align with earlier commitments.
123|Reciprocity|A sense of obligation to return a favor.
124|Authority|Influence that comes from perceived expertise or status.
125|Scarcity|Limited time or availability can make an offer seem more valuable.
125|Liking|People may be more willing to comply with someone they like or identify with.
126|Cyberbullying|In this course, repeated intentional digital harm between minors, often involving unequal power.
127|Cyberharassment|A broad category of unwanted or harmful online conduct that can include a single incident and adult participants.
128|Cyberstalking|Repeated, intense unwanted conduct involving threats or fear for personal safety. Surveillance and escalation are important clues.
129|Digital self-harm|Posting harmful content about oneself anonymously or under another identity.
131|Power imbalance|One person has an advantage that makes it harder for the target to respond or defend themselves.
132|Persistence|Digital content can remain accessible or resurface long after the original post.
133|Anonymity|A person’s identity is concealed from others.
134|Underreporting|Some people who experience harm do not report it, leaving gaps in complaint data.
141|Intimate partner violence (IPV)|Abuse within an intimate relationship can involve physical harm, threats, sexual abuse and financial or social control.
142|Cycle of abuse|A model of tension building, an abusive incident, reconciliation and calm. Individual experiences vary.
146|Coercive monitoring|Using surveillance or demands for information to control another person.
147|Dual-use technology|An everyday feature can support voluntary coordination or be misused for control.
148|Financial control|Restricting access to money or resources to limit another person’s independence.
149|Social isolation|Cutting someone off from friends, family or other sources of support.
151|Krone’s typology|A classification of online child exploitation based on behavior. A single case can involve multiple roles.
152|Browser|In Krone’s model, a person who comes across abuse material by chance and keeps it.
151|Trawler|In Krone’s model, someone who actively seeks abuse material on the open web.
153|Non-secure collector|A collector who participates in open exchanges.
154|Secure collector|A collector who participates in closed, restricted groups.
156|Groomer|Someone who develops contact with a child for exploitation.
157|Producer|In Krone’s model, someone who records abuse.
158|Distributor|A person whose main activity is sharing abuse material.
159|Physical abuser|In Krone’s model, someone whose primary offense is contact abuse.
161|Sextortion|Threatening to disclose intimate images to demand money, more images or another form of compliance.
162|Sharenting|Adults posting about their children online, potentially creating a lasting digital footprint.
163|Deceptive design / dark patterns|Interface choices that mislead users or steer them toward decisions they might otherwise avoid.
166|Safety by Design|Building protections into a service from the start through provider responsibility, user empowerment and transparency.
166|Service provider responsibility|The platform takes steps to reduce foreseeable harm, including protective defaults.
167|User empowerment and autonomy|Users have meaningful, accessible controls over their experience.
168|Transparency and accountability|A service explains its decisions and makes its safety outcomes open to scrutiny.
171|Price transparency|Showing the real cost of a purchase clearly, including purchases made with virtual currency.
172|Probability disclosure|Showing the chance of receiving each possible reward before purchase.
174|Data minimization|Collecting only the information needed for a specific purpose.
176|Hacktivism|Digital action to advance a social or political cause.
177|Cyberterrorism|The lecture’s two-part test asks whether social or political ideology motivates the act and whether it causes widespread fear.
178|Cyberwarfare|Digital operations that serve military or strategic objectives, such as espionage or sabotage.
181|Digital piracy|Unauthorized copying, distribution or use of copyrighted digital works.
186|Digital vigilantism|Using online tools to punish a perceived wrong outside formal legal processes.
187|Doxxing|Exposing someone’s private identifying information without consent. Motive helps determine whether the act is also vigilantism.
191|Insider risk|Potential harm from people with legitimate access, whether accidental, negligent or deliberate.
191|Accidental disclosure|An unintended exposure of information. A mistake alone does not establish negligence.
192|Negligent handling|Failure to take reasonable or required precautions, even without intending harm.
194|Sabotage|Deliberate damage or disruption intended to impair operations.
`.trim().split('\n').map(line=>{
 const [n,term,definition]=line.split('|')
 return {term,definition,item:bank[Number(n)-1]}
}).sort((a,b)=>a.term.localeCompare(b.term))

const normalizeTerm=t=>t.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const topicMenu=el('kwTopic'),queryBox=el('kwQuery'),modal=el('example')
topicMenu.add(new Option('All topics','-1'))
topics.forEach((topic,i)=>topicMenu.add(new Option(topic,i)))
// Each row has a term, a case, a recall question and a distinguishing clue.
const drills=`Crime|A city makes selling stolen accounts punishable under its criminal code.|Which label depends on a criminal statute even when a group approves of the conduct?|A legal prohibition
Deviance|A chess club frowns on gloating even though it is legal.|Which label can change when group expectations change but the law stays the same?|Breaking a social norm
Subculture|A speedrunning community has its own language, status system and rituals.|What do we call a smaller group with customs distinct from those of the wider society?|Shared customs within a larger culture
Sociology|A researcher studies how family structure and social class influence friendship networks.|Which field takes institutions and social relationships as its central subject?|Social groups and institutions
Criminology|A study compares offending and victimization rates across cities.|Which field specifically studies crime and society’s response to it?|Offending and victimization
Psychology|A researcher tests how anxiety affects an individual’s attention.|Which field focuses on individual behavior and mental processes?|Thoughts, emotions and behavior
Usable security|Designers compare which privacy screen leads to fewer accidental disclosures.|Which field asks whether people can actually use a protective feature correctly?|Ease of using protective controls
Wall’s typology|An instructor sorts offenses into four groups based on the harm, including trespass and violence.|Which classification system groups online fraud and theft together and treats obscenity separately?|Four categories of online harm
Cyber-trespass|Someone enters a restricted university system without permission and leaves the data unchanged.|Which of Wall’s categories focuses on crossing a protected boundary?|Unauthorized entry
Cyber-deception|A fake ticket seller takes payments for seats that do not exist.|Where does Wall place online fraud and theft?|Dishonest acquisition of money or property
Cyber-violence|A group sends threatening messages to frighten a witness.|Which of Wall’s categories includes targeted online intimidation?|Threats and harmful communications
Cyber-porn / obscenity|A case concerns the distribution of material prohibited under an obscenity statute.|Which of Wall’s categories concerns offenses defined by sexually explicit content?|Offenses involving obscene material
Cyber-enabled crime|A long-running mail scam moves to email and reaches many more victims.|Which category has an offline equivalent that technology can expand?|Traditional offense at a new scale
Cyber-dependent crime|An offense consists entirely of disrupting the availability of a computer network.|Which category requires a computer system as both a means and a target?|No equivalent without computing
Theory|A researcher explains why closer ties to offending peers might predict more offending.|What goes beyond describing a pattern by explaining why it occurs?|An explanation connecting concepts
Logical consistency|A model assumes the same decision is both voluntary and involuntary under identical conditions.|Which criterion fails when a conclusion contradicts its own assumptions?|Freedom from contradiction
Scope|A study asks whether an explanation developed for teenagers also applies to older adults.|Which criterion concerns the boundaries of an explanation?|Range of application
Parsimony|Two models predict equally well, but one requires fewer assumptions.|Which criterion favors the simpler of two equally effective explanations?|Economy of assumptions
Testability / falsifiability|A researcher names a result that would prove her explanation wrong.|Which criterion requires the possibility of disproof, even before data are collected?|A possible falsifying observation
Empirical validity|Repeated studies produce the outcome a model predicted.|Which criterion asks whether the evidence actually supports an explanation?|Support from observed findings
Usefulness|A school uses a theory to decide which prevention program to adopt.|Which criterion asks whether an explanation can guide real-world decisions?|Practical value
Merton’s strain theory|A society celebrates wealth while restricting legitimate paths to it for much of the population.|Whose original structural account ties crime rates to a gap between cultural goals and approved opportunities?|Social pressure and unequal access to success
Conformity|A student earns a license by completing every required course and test.|Which adaptation accepts both conventional goals and approved means?|Accept the goal and the means
Innovation|A salesperson wants a promotion and falsifies figures to get it.|Which adaptation maintains a conventional goal but substitutes prohibited means?|Keep the goal and break the rules
Ritualism|A worker abandons hopes of advancement but keeps following office procedures to the letter.|Which adaptation preserves the approved routine after reducing the ambition behind it?|Keep the means and lower the goal
Retreatism|A person walks away from conventional success and its approved paths without proposing a new system.|Which adaptation rejects both goals and means without replacing them?|Reject both and withdraw
Rebellion|A movement replaces wealth and competition with its own goals and cooperative rules.|Which adaptation creates alternatives to both the old goals and the old means?|Reject both and replace them
General strain theory (GST)|Agnew explains how a painful experience can lead to anger and then to criminal coping.|Which individual-level theory includes failure, loss and harmful treatment as sources of pressure?|Negative emotion and coping with strain
Blocked goal|An applicant never receives a position they have worked toward for years.|Which source of strain concerns a desired outcome that was never achieved?|Failure to attain something valued
Loss of a positive stimulus|A musician loses a practice space they have enjoyed for years.|Which strain involves removal of a benefit someone already had?|Something valued is taken away
Negative stimulus|A new supervisor begins humiliating an employee every morning.|Which strain involves introducing an unpleasant condition into someone’s life?|A harmful experience is added
Objective strain|Researchers judge how upsetting an event is by asking how most members of a group would feel.|Which kind of strain is assessed using a typical group response?|The group’s usual appraisal
Subjective strain|A student finds a grade devastating even though classmates see it as a good result.|Which kind of strain depends on the affected person’s interpretation?|An individual appraisal
Vicarious strain|A parent feels distress after watching their child experience discrimination.|Which type of strain comes from harm experienced by someone else?|Witnessing another person’s hardship
Anticipated strain|An employee worries about a possible closure months before a decision is made.|Which type of strain can occur before the feared event takes place?|Expected future hardship
Self-control theory|A person grabs a small immediate payoff despite a large risk of future loss.|Which theory do Gottfredson and Hirschi associate with impulsivity and short-term rewards?|Immediate gratification over later costs
Big Five (OCEAN)|A personality inventory scores openness, conscientiousness, extraversion, agreeableness and neuroticism.|Which framework includes openness and agreeableness alongside three other broad traits?|Five personality dimensions
Openness|A student seeks out unfamiliar art, ideas and experiences.|Which OCEAN dimension is most closely tied to intellectual curiosity?|Curiosity and novelty
Conscientiousness|A team member reliably meets deadlines and keeps careful records.|Which OCEAN trait best predicts an organized, dependable work style?|Planning and follow-through
Extraversion|A student seeks lively group discussions and enjoys meeting strangers.|Which trait shared by OCEAN and PEN concerns sociability?|Social energy
Agreeableness|A teammate tries to cooperate and readily compromises in disputes.|Which Big Five trait concerns willingness to get along with others?|Cooperation and consideration
Neuroticism|A student is easily upset and frequently worries about setbacks.|Which trait shared by OCEAN and PEN concerns negative emotional reactivity?|Anxiety and emotional sensitivity
Eysenck’s PEN model|A researcher measures psychoticism alongside extraversion and neuroticism.|Which three-factor model includes psychoticism?|Three traits including psychoticism
Social learning theory|Akers explains a student’s behavior through friends, beliefs, copying and consequences together.|Which theory combines differential association, definitions, imitation and reinforcement?|Akers’ four learning mechanisms
Differential association|A researcher measures how often a teen spends time with close friends who offend.|Which concept emphasizes who provides the setting for learning criminal behavior?|Frequency and closeness of peer contact
Definitions|A person believes cheating is acceptable whenever an exam seems unfair.|What does Akers call attitudes that favor or oppose a behavior?|Beliefs about acceptable conduct
Imitation|A newcomer repeats the exact gestures they saw a group leader perform.|Which Akers concept refers specifically to reproducing a model’s actions?|Copying an observed act
Differential reinforcement|Friends praise a behavior, but repeated penalties eventually outweigh their approval.|Which Akers concept weighs expected rewards against punishments?|Balance of positive and negative consequences
Vicarious reinforcement|Seeing a classmate earn recognition makes a student more likely to volunteer.|What occurs when an observer is encouraged by a reward someone else receives?|Watching another person get rewarded
Direct reinforcement|A student receives praise for speaking up and begins participating more.|Which form of reinforcement follows the learner’s own action?|Receiving the reward yourself
Observational learning|Bandura’s Bobo doll study asks whether children acquire aggressive behavior by watching an adult model.|What broad learning process can take place by watching a model before any personal reward occurs?|Learning by watching a model
Self-efficacy|A witness believes they can complete a difficult reporting procedure.|Which belief answers “Can I do this?” regardless of what happens afterward?|Confidence in one’s own ability
Outcome expectation|A student believes reporting a threat will lead to a quick response.|Which belief answers “What will happen if I do this?”|A predicted consequence
Neutralization and drift|A person temporarily excuses a violation and later returns to following conventional rules.|Which Sykes and Matza framework explains movement between conformity and offending?|Temporarily setting conventional rules aside
Denial of responsibility|“I had no choice. They forced me.”|Which neutralization denies control over the decision?|Claiming an absence of choice
Denial of injury|“I put it back. Nobody lost anything.”|Which neutralization disputes the existence of harm?|Claiming no damage occurred
Denial of the victim|“They cheated everyone else, so they had it coming.”|Which neutralization portrays the target as deserving the outcome?|Blaming the target
Condemnation of the condemners|“The people accusing me do the same thing every week.”|Which neutralization shifts attention to the critics’ hypocrisy?|Attacking the accusers
Appeal to higher loyalties|“I broke the rule because my teammates were counting on me.”|Which neutralization puts an obligation to friends above a public rule?|Group duty comes first
Moral disengagement|Bandura describes how people silence their own moral objections to harmful conduct.|Which broad framework includes language changes, comparisons and shifts in responsibility?|Suspending moral self-restraint
Euphemistic labeling|An official describes falsifying records as “tidying up the figures.”|Which mechanism uses gentler words to soften wrongdoing?|Sanitized language
Advantageous comparison|“Compared with what the other team did, our cheating looks harmless.”|Which mechanism makes misconduct look mild by contrasting it with something worse?|A worse act as a reference point
Displacement of responsibility|An employee says only the supervisor who ordered the act is accountable.|Which Bandura mechanism shifts agency upward to an authority?|Blame follows the chain of command
Diffusion of responsibility|A crowd member feels little personal guilt because hundreds took part.|Which mechanism spreads accountability among many participants?|Shared blame across a group
Moral justification|A person portrays harming others as a noble duty for society.|Which mechanism reframes a harmful action as serving a worthy cause?|A higher purpose makes the act seem right
Routine activity theory (RAT)|A researcher studies where offenders and targets meet without effective supervision.|Which theory explains crime through the convergence of three conditions in time and space?|Offender, target and absent guardian
Capable guardian|A librarian notices a theft in progress and intervenes.|What role does effective supervision play in routine activity theory?|Someone able to prevent the act
Suitable target|A visible, valuable and portable object draws the attention of a thief.|Which routine activity element depends on the attractiveness of the person or object at risk?|An attractive opportunity for an offender
Motivated offender|Someone willing to steal enters the area where a valuable item is unattended.|Which routine activity element supplies willingness to offend?|Readiness to commit the act
Situational crime prevention (SCP)|A designer changes an environment to make offenses harder, riskier and less rewarding.|Which prevention framework includes five strategies for changing immediate opportunities?|Redesigning the immediate setting
Increase risks|A store assigns staff to watch exits so shoplifters are more likely to be noticed.|Which situational strategy raises the likelihood of detection?|Greater visibility to observers
Reduce rewards|An app stops awarding points for posts that violate its rules.|Which prevention strategy removes the payoff from misconduct?|Less benefit from offending
Reduce provocations|A moderator introduces a cooling-off period to calm an argument.|Which situational strategy addresses triggers such as anger or frustration?|Fewer emotional triggers
Remove excuses|A testing center clearly displays the rules so students cannot claim ignorance.|Which strategy makes rule breaking harder to justify?|Clear instructions and expectations
Deterrence|A driver avoids a violation because of the possibility of a penalty.|Which broad theory links the prospect of punishment to decisions about offending?|Consequences discourage offending
Certainty|A student now expects a much higher chance of being penalized for cheating.|Which deterrence dimension measures the perceived probability of punishment?|Likelihood of a sanction
Celerity|A penalty now follows a violation within hours instead of weeks.|Which punishment dimension depends on how long an offender waits for consequences?|Speed of punishment
Severity|A suspension increases from a week to a semester.|Which punishment dimension concerns the magnitude of a penalty?|Harshness of the sanction
General deterrence|Classmates decide against cheating after watching another student receive a penalty.|Which type of deterrence changes the behavior of bystanders?|Effect on observers
Specific deterrence|A penalized player decides to avoid a second violation.|Which type of deterrence targets repeat offending by the sanctioned individual?|Effect on the person punished
NIBRS|A police department submits linked details about multiple victims in a single incident.|Which FBI system collects incident-based reports from participating law enforcement agencies?|National Incident-Based Reporting System
NCVS|A national household survey asks about victimization regardless of whether police were notified.|Which survey can capture a theft that a household never reported to police?|National Crime Victimization Survey
IC3|An online fraud victim files a complaint with the FBI’s internet complaint center.|Which FBI service collects internet crime complaints directly from the public?|Internet Crime Complaint Center
Offender self-report|Researchers ask participants about offenses they themselves committed last year.|Which survey method asks about one’s own offending rather than victimization?|Admissions of personal misconduct
Dark figure of crime|A researcher estimates the gap between all crimes and those visible in official statistics.|What term describes offenses that official counts leave out?|Hidden share of actual crime
Recall error|A respondent places a two-year-old incident inside the past six months by mistake.|Which measurement problem arises from inaccurate memory?|Misremembered details
Selection bias|Researchers estimate campus victimization by recruiting only from a victim support group.|Which bias arises because of who enters the sample?|Unrepresentative recruitment
Double counting|An analyst adds a police report and an IC3 complaint about the same theft as separate cases.|What error inflates a total when records refer to the same event?|Duplicate incidents
Classification inconsistency|Two agencies assign different offense labels to otherwise identical reports.|What problem makes data hard to compare when coding practices vary?|Inconsistent categories
Phone phreaking|Enthusiasts in the 1970s explore the workings of telephone networks.|What early activity centered on telephone systems before modern computer hacking became widespread?|Telephone network exploration
Hacker ethic|Club members value curiosity, sharing knowledge and judging people by their skills.|What name describes the shared values of early computing communities?|Openness and technical merit
Crime as a service|An illicit marketplace rents capabilities to customers who cannot develop them themselves.|What economic model separates criminal service providers from paying users?|Rented capabilities
Rogers’ hacker typology|A researcher sorts hackers by skill, motives and their relationship to an organization.|Which framework includes newcomers, coders and old guard hackers?|A classification of hacker roles
Newcomer|A novice depends on existing tools and knows little about how they work.|Which Rogers category describes a beginner with limited technical understanding?|Reliance on ready-made tools
Coder|One member’s main job is writing the software the group uses.|Which Rogers role centers on programming itself?|Developing programs
Old guard hacker|An experienced enthusiast values intellectual challenge over personal profit.|Which Rogers category is associated with the early tradition of technical exploration?|Veteran motivated by curiosity
Internal|An employee misuses privileges that come with their position at the affected company.|Which Rogers category describes a person by their position inside the organization?|Organizational access
Professional criminal|An offender treats cybercrime as a business and selects jobs for their financial returns.|Which Rogers category describes an offender whose primary goal is making money?|Profit as the main motive
Phantom debt collection|A caller demands payment for a loan the recipient never took out.|Which scam relies on a fictitious obligation to pay?|A nonexistent debt
Employment fraud|A fake recruiter charges an applicant for placement in a job that never existed.|Which fraud category exploits someone seeking work?|A false job offer
Prize or grant fraud|A supposed contest winner must pay before collecting imaginary winnings.|Which scam promises an award in exchange for a fee?|A fictitious award
Products and services fraud|An online store takes payment for shoes it never plans to deliver.|Which scam category covers a dishonest promise to supply goods or perform work?|A purchase that goes unfulfilled
Charity fraud|A fake relief organization diverts contributions intended for disaster survivors.|Which fraud category exploits the desire to support a cause?|Misappropriated donations
Relationship or trust fraud|A supposed romantic partner invents a medical emergency and asks for cash without promising a return.|Which category relies on a personal bond to obtain assistance without an investment pitch?|Exploitation of personal trust alone
Investment fraud|An anonymous broker promises guaranteed profits on a fictional fund.|Which category centers on the promise of a financial return?|A fraudulent promise of gains
Pig butchering|A new online friend cultivates trust for months before asking for progressively larger investments.|What term describes the long-running combination of relationship fraud and investment fraud?|Trust building followed by escalating deposits
Social proof|A shopper chooses a product because thousands of reviewers appear to recommend it.|Which persuasion principle uses other people’s choices as evidence?|Following the crowd
Commitment and consistency|A person agrees to a larger request to avoid contradicting a smaller promise they already made.|Which principle creates pressure to stay aligned with earlier decisions?|Sticking to a prior commitment
Reciprocity|A recipient feels obligated to donate after receiving a free gift.|Which principle makes a favor feel like a debt?|Returning a favor
Authority|A caller’s supposed official rank persuades a listener to cooperate.|Which persuasion principle depends on perceived expertise or position?|Trust in status or credentials
Scarcity|A buyer acts quickly because the listing claims only one item remains.|Which principle increases perceived value by limiting availability?|Limited time or supply
Liking|A customer trusts a salesperson because they share hobbies and interests.|Which persuasion principle depends on personal affinity?|Rapport and similarity
Cyberbullying|Several teens repeatedly humiliate a younger classmate in a group chat where they control the audience.|Which course term emphasizes repeated intentional harm between minors and unequal power?|Repeated peer abuse between minors
Cyberharassment|An adult receives a hostile personal message without subsequent contact or threats.|Which broad course term can include an isolated abusive message involving adults?|Unwanted abusive communication
Cyberstalking|A former acquaintance repeatedly tracks and threatens a person who now fears for their safety.|Which term describes escalating unwanted contact that causes fear for personal safety?|Repeated threats or frightening surveillance
Digital self-harm|A student uses an anonymous profile to post cruel messages about themselves.|Which behavior involves the apparent target also being the author of the abuse?|Self-directed anonymous abuse
Power imbalance|A popular student can mobilize a large audience against a classmate with little support.|Which factor makes it harder for one side to defend itself?|Unequal social influence
Persistence|An embarrassing post keeps resurfacing years after the original incident.|Which property allows digital harm to continue long after publication?|Content remains accessible
Anonymity|A target cannot tell who wrote a hostile message.|Which property concerns the concealment of the sender’s identity?|An unknown author
Underreporting|Students stay silent about abuse because they fear losing their phones.|Which process causes complaint numbers to fall short when victims choose not to speak up?|Incidents left unreported
Intimate partner violence (IPV)|A study examines threats, isolation and physical harm within romantic relationships as a group.|Which broad term covers abuse by a current or former romantic partner?|Abuse within a partner relationship
Cycle of abuse|A case study describes rising tension, an incident, apologies and a period of calm.|Which model describes four possible recurring stages of relationship abuse?|Tension, incident, reconciliation and calm
Coercive monitoring|A partner threatens consequences unless given constant access to another person’s messages.|Which behavior turns surveillance into a means of controlling a partner?|Compelled surveillance
Dual-use technology|The same map feature can help friends meet voluntarily or let someone control a partner’s movements.|What concept explains how an everyday tool can serve both beneficial and harmful purposes?|One feature with contrasting uses
Financial control|A partner blocks access to money needed for food or transport.|Which form of control restricts someone’s economic independence?|Restricted access to resources
Social isolation|A partner pressures someone to stop seeing friends and relatives.|What tactic separates someone from their support network?|Cutting off social support
Krone’s typology|A researcher classifies child exploitation cases by whether the main behavior involves collection, contact or sharing.|Which framework distinguishes browsers, trawlers and collectors?|An offender classification based on exploitation behaviors
Browser|A case involves accidental discovery and retention of abuse material.|Which Krone category involves a chance encounter followed by keeping the material?|Incidental discovery
Trawler|A case involves intentionally seeking abuse material on the open web without trading.|Which Krone category emphasizes an active public search rather than chance discovery?|Deliberate searching
Non-secure collector|A collector exchanges material in open groups to expand a collection.|Which Krone category describes collection through unrestricted exchanges?|Open trading for collection
Secure collector|A collector exchanges material only in restricted groups.|Which Krone category describes a collector who trades in closed settings?|Restricted trading for collection
Groomer|The main concern is an adult developing contact with a child for exploitation.|Which role focuses on forming an exploitative relationship with a child?|Exploitative relationship building
Producer|A case centers on making a recording of abuse.|Which role in Krone’s model centers on creating the recorded material?|Recording abuse
Distributor|A case centers on disseminating material to others rather than expanding a collection.|Which Krone role makes sharing the primary activity?|Dissemination as the main goal
Physical abuser|The central offense in a case is direct contact abuse, with any recording secondary.|Which Krone role centers on physical contact abuse?|Direct physical abuse
Sextortion|A person demands payment by threatening to share private intimate images.|What term describes coercion through threatened disclosure of intimate images?|Image-based extortion
Sharenting|A parent creates a public online diary documenting a child’s life.|What is the term for adults posting about their own children online?|A digital footprint created by parents
Deceptive design / dark patterns|An app makes acceptance obvious but hides the option to decline.|What term covers interface choices designed to mislead people into unwanted decisions?|Manipulative interface choices
Safety by Design|A team considers risks to children at every stage of product development, starting before launch.|Which framework combines provider responsibility, user empowerment and transparency?|Preventing harm during product development
Service provider responsibility|A service turns on protective settings for minors automatically.|Which safety principle assigns the duty to reduce foreseeable harm to the platform itself?|Protective defaults set by the provider
User empowerment and autonomy|An app gives users clear controls over who can contact them.|Which safety principle emphasizes meaningful personal choice?|Control in the user’s hands
Transparency and accountability|A platform publishes moderation outcomes, explains removals and reports appeal decisions.|Which safety principle makes the platform’s performance open to scrutiny?|Public explanations and oversight
Price transparency|A game displays the real dollar amount next to every purchase made in tokens.|Which design choice helps customers see how much they will spend?|Clear monetary costs
Probability disclosure|A game shows the chance of receiving each reward before a player buys a randomized item.|Which disclosure lets a buyer evaluate how likely a rare reward is?|Visible odds
Data minimization|An app asks only for a city when it has no need for an exact address.|Which principle limits collection to information needed for a purpose?|Only necessary data
Hacktivism|Protesters use a digital campaign to advocate political change without causing widespread fear.|Which term describes online activism driven by a cause rather than profit?|Digital protest
Cyberterrorism|An ideologically motivated digital attack creates widespread public fear to force political change.|Which course category requires both ideological motivation and widespread fear?|Ideology combined with public fear
Cyberwarfare|A state uses digital operations to support a military campaign.|Which term describes cyber operations in pursuit of military or strategic objectives?|Strategic operations in conflict
Digital piracy|A group distributes copyrighted movies online without permission or a legal exception.|What term covers unauthorized copying or distribution of protected digital works?|Copyright infringement involving digital works
Digital vigilantism|An online crowd organizes its own punishment for someone it believes broke a rule.|Which term emphasizes a group imposing punishment outside formal procedures?|Informal online punishment
Doxxing|Someone publishes another person’s private home address without permission for attention.|Which term describes revealing private identifying information regardless of motive?|Exposure of private identity details
Insider risk|A company assesses the potential for both mistakes and deliberate misuse by authorized staff.|What umbrella term covers harm that can arise from trusted access?|Risk from authorized access
Accidental disclosure|A software error exposes information despite an employee following the required procedure.|What is the narrowest label for an unintended release with no evidence of negligence?|Unintentional exposure despite precautions
Negligent handling|An employee ignores a mandatory check to save time, causing an unintended leak.|What term applies when someone disregards a required precaution without intending the harm?|Failure to exercise required care
Sabotage|An employee intentionally destroys company files to disrupt operations.|Which term describes deliberate damage intended to prevent work from continuing?|Intentional disruption`.split('\n').map((line,id)=>{
 const [term,caseText,recall,clue]=line.split('|')
 const entry=terms.find(t=>t.term===term)
 return {...entry,id,caseText,recall,clue,topic:entry.item.topic}
})
const groups=topics.map((_,i)=>drills.filter(d=>d.topic===i))
const modes=['Scenario','Definition','Recall','Key clue','Identify the term']
function shuffledCopy(values){
 const copy=values.slice()
 for(let i=copy.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[copy[i],copy[j]]=[copy[j],copy[i]]
 }
 return copy
}
// Prefer related alternatives. Avoid broad parent terms when testing subtypes.
const families=[[0,6],[7,13],[14,20],[21,26],[27,34],[35,42],[43,52],[53,58],[59,64],[65,68],[69,73],[74,79],[80,83],[84,88],[89,92],[93,97],[98,105],[106,111],[112,115],[116,119],[120,125],[126,134],[135,138],[139,144],[145,150],[151,154]]
const parents=[7,21,27,36,42,43,50,53,59,65,69,74,92,120,126,138,151]
function makeDrill(d,mode){
 const [lo,hi]=families.find(([a,b])=>d.id>=a&&d.id<=b)
 const valid=x=>x!==d&&!parents.includes(x.id)&&
  ![[104,105],[112,113],[113,114],[120,122],[120,124],[120,125],[145,146],[145,147],[146,147],[149,150]].some(g=>g.includes(d.id)&&g.includes(x.id))
 const close=shuffledCopy(drills.slice(lo,hi+1).filter(valid))
 const rest=shuffledCopy(groups[d.topic].filter(x=>valid(x)&&!close.includes(x)))
 const options=shuffledCopy([d,...close.concat(rest).slice(0,3)])
 const prompts=[
  d.caseText+' Which course concept best fits this example?',
  'Which definition best describes '+d.term+'?',
  d.recall,
  'Which clue would help you recognize '+d.term+' in a case?',
  'Which term matches this definition? “'+d.definition+'”'
 ]
 const field=mode===1?'definition':mode===3?'clue':'term'
 return {d,mode,prompt:prompts[mode],options:options.map(x=>x[field]),answer:d[field],picked:null}
}
const progressKey='cnit422.keywords.v1'
let records={}
try{records=JSON.parse(localStorage.getItem(progressKey))||{}}catch{}
function saveDrills(){
 try{localStorage.setItem(progressKey,JSON.stringify(records))}catch{el('save').textContent='Keyword progress is available for this visit only'}
}
const seen=d=>records[d.term]||{}
const passed=d=>modes.filter((_,i)=>seen(d)[i]===true).length
function nextMode(d){
 const untried=modes.findIndex((_,i)=>seen(d)[i]===undefined)
 if(untried!==-1)return untried
 const missed=modes.findIndex((_,i)=>seen(d)[i]===false)
 return missed<0?0:missed
}
let round=[],cursor=0,unit='',fin=false
function openDrills(items,label){
 round=items
 cursor=0
 unit=label
 fin=false
 showDrill()
 if(!modal.open)modal.showModal()
}
function oneTerm(d){
 const start=nextMode(d)
 openDrills(modes.map((_,i)=>makeDrill(d,(start+i)%5)),'Single keyword')
}
function studySet(items,title){
 // One question per term, moving to new formats on later rounds.
 openDrills(shuffledCopy(items).map(d=>makeDrill(d,nextMode(d))),title)
}
function jumpDrill(i){
 cursor=i
 fin=false
 showDrill()
}
function finishRound(){
 fin=true
 const missed=round.filter(x=>x.picked!==x.answer)
 el('exampleInfo').textContent='Round complete'
 el('sampleQ').textContent=(round.length-missed.length)+' of '+round.length+' correct'
 const list=el('sampleAnswers')
 list.replaceChildren()
 if(missed.length)list.append(button('Retry missed ('+missed.length+')',()=>openDrills(missed.map(x=>makeDrill(x.d,x.mode)),unit),'primary'))
 list.append(button('Practice again',()=>openDrills(round.map(x=>makeDrill(x.d,x.mode)),unit)))
 el('sampleResult').replaceChildren()
 el('sampleResult').className=''
 el('drillControls').hidden=true
 el('drillMeter').hidden=true
 modal.scrollTop=0
}
function showDrill(){
 const q=round[cursor],d=q.d
 const list=el('sampleAnswers'),result=el('sampleResult')
 el('drillControls').hidden=false
 el('drillMeter').hidden=false
 el('exampleInfo').textContent=unit+' · '+(cursor+1)+' of '+round.length
 el('drillMode').textContent=(unit===topics[d.topic]?'':topics[d.topic]+' · ')+modes[q.mode]
 el('drillPoints').textContent=round.filter(x=>x.picked===x.answer).length+' correct'
 el('meterFill').style.width=100*round.filter(x=>x.picked!==null).length/round.length+'%'
 el('sampleQ').textContent=q.prompt
 list.replaceChildren()
 result.replaceChildren()
 result.className=''
 q.options.forEach((option,j)=>{
  const b=button(option,()=>{
   if(q.picked!==null)return
   q.picked=option
   records[d.term]={...seen(d),[q.mode]:option===q.answer}
   saveDrills()
   showDrill()
   el('drillNext').focus({preventScroll:true})
   el('drillControls').scrollIntoView({block:'nearest'})
  },'option')
  const letter=document.createElement('b')
  letter.textContent='ABCD'[j]
  b.prepend(letter)
  if(q.picked!==null){
   b.disabled=true
   if(option===q.answer)b.classList.add('ok')
   else if(option===q.picked)b.classList.add('bad')
  }
  list.append(b)
 })
 if(q.picked!==null){
  const correct=q.picked===q.answer
  result.className=correct?'ok':'bad'
  const heading=document.createElement('strong')
  heading.textContent=(correct?'Correct · ':'Answer · ')+d.term
  const info=document.createElement('div')
  info.textContent=q.mode===1||q.mode===4?d.caseText:d.definition
  const cite=document.createElement('small')
  cite.textContent=d.item.source
  result.append(heading,info,cite)
 }
 el('drillPrev').disabled=cursor===0
 const remaining=round.findIndex(x=>x.picked===null)
 el('drillNext').textContent=cursor<round.length-1?'Next →':remaining<0?'Results →':remaining===cursor?'Results →':'Next unanswered →'
 el('drillNext').disabled=cursor===round.length-1&&remaining===cursor
 modal.scrollTop=0
}
el('drillPrev').onclick=()=>jumpDrill(cursor-1)
el('drillNext').onclick=()=>{
 if(cursor<round.length-1)return jumpDrill(cursor+1)
 const pending=round.findIndex(x=>x.picked===null)
 if(pending>=0)return jumpDrill(pending)
 finishRound()
}
document.addEventListener('keydown',e=>{
 if(!modal.open||fin||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault()
  el(e.key==='ArrowRight'?'drillNext':'drillPrev').click()
 }else if(/^[a-d1-4]$/i.test(e.key)){
  e.preventDefault()
  el('sampleAnswers').children['abcd1234'.indexOf(e.key.toLowerCase())%4]?.click()
 }
})
function buildGroups(){
 const container=el('drillGroups')
 const expanded=Array.from(container.querySelectorAll('details')).map(node=>node.open)
 container.replaceChildren()
 groups.forEach((group,i)=>{
  const card=document.createElement('section')
  card.className='card unit'
  const earned=group.reduce((n,x)=>n+passed(x),0)
  const total=group.length*5
  card.innerHTML='<div class="row"><span class="eyebrow">Topic '+String(i+1).padStart(2,'0')+'</span><span class="muted">'+group.length+' terms</span></div><h3>'+topics[i]+'</h3><div class="bar"><i style="width:'+100*earned/total+'%"></i></div><p class="muted">'+earned+' of '+total+' questions correct</p>'
  const controls=document.createElement('div')
  controls.className='unitActions'
  controls.append(button('Practice section →',()=>studySet(group,topics[i]),'primary'))
  const missed=group.flatMap(d=>modes.flatMap((_,k)=>seen(d)[k]===false?[{d,k}]:[]))
  if(missed.length)controls.append(button('Retry missed ('+missed.length+')',()=>openDrills(shuffledCopy(missed).map(({d,k})=>makeDrill(d,k)),topics[i])))
  card.append(controls)
  const picker=document.createElement('details')
  picker.open=expanded[i]||false
  picker.innerHTML='<summary>Choose a keyword</summary>'
  group.slice().sort((a,b)=>a.term.localeCompare(b.term)).forEach(d=>{
   const b=button(d.term,()=>oneTerm(d))
   const score=document.createElement('span')
   score.textContent=passed(d)+'/5'
   b.append(score)
   picker.append(b)
  })
  card.append(picker)
  container.append(card)
 })
}
el('mixTerms').onclick=()=>studySet(drills,'All topics')
modal.addEventListener('close',()=>{
 if(location.hash==='#keyword-practice')buildGroups()
})
function listTerms(){
 const words=normalizeTerm(queryBox.value).split(' ')
 const items=terms.filter(({term,definition,item})=>{
  const text=normalizeTerm([term,definition,item.title,item.source,topics[item.topic]].join(' '))
  return (+topicMenu.value===-1||item.topic===+topicMenu.value)&&words.every(word=>text.includes(word))
 })
 el('kwCount').textContent=items.length+' of '+terms.length+' terms'
 const holder=el('kwItems')
 holder.replaceChildren()
 const label=(tag,text,style)=>{
  const node=document.createElement(tag)
  node.textContent=text;node.className=style||'';return node
 }
 for(const {term,definition,item} of items){
  const entry=document.createElement('section')
  const group=document.createElement('div')
  group.append(label('h3',term),label('p',definition),label('small',topics[item.topic]+' · '+item.source,'muted'))
  const practice=button('Practice 5 →',()=>oneTerm(drills.find(d=>d.term===term)))
  practice.setAttribute('aria-label','Practice five questions on '+term)
  entry.append(group,practice)
  holder.append(entry)
 }
 if(!items.length)holder.append(label('p','No matches. Try another term or clear the filters.'))
}
queryBox.oninput=topicMenu.onchange=listTerms
el('kwClear').onclick=()=>{topicMenu.value='-1';queryBox.value='';listTerms();queryBox.focus()}
function switchSection(){
 const show=location.hash==='#keywords'
 if(modal.open)modal.close()
 const training=location.hash==='#keyword-practice'
 el('keywordTraining').hidden=!training
 el('practiceArea').hidden=show||training
 el('trainLink').setAttribute('aria-current',training?'page':'false')
 if(training)buildGroups()
 el('glossary').hidden=!show
 el('summary').style.display=show||training?'none':''
 el('studyLink').setAttribute('aria-current',show||training?'false':'page')
 el('kwLink').setAttribute('aria-current',show?'page':'false')
 if(show)listTerms()
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',switchSection)
switchSection()
