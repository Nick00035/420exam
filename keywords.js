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
function sample(item){
 el('sampleQ').textContent=item.q
 el('exampleInfo').textContent=topics[item.topic]+' · Practice only'
 const list=el('sampleAnswers'),result=el('sampleResult')
 list.replaceChildren()
 result.replaceChildren()
 result.className=''
 item.options.forEach((option,j)=>{
 const b=button(option,()=>{
  Array.from(list.children).forEach((other,i)=>{
   other.disabled=true
   if(item.options[i]===item.answer)other.classList.add('ok')
   else if(b===other)other.classList.add('bad')
  })
  const right=option===item.answer
  result.className=right?'ok':'bad'
  result.textContent=(right?'Correct. ':'Correct answer — '+item.answer+'. ')+item.why
  result.scrollIntoView({block:'nearest'})
 },'option')
 const letter=document.createElement('b')
 letter.textContent='ABCDE'[j]
 b.prepend(letter)
 list.append(b)
 })
 modal.showModal()
 modal.scrollTop=0
}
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
  const practice=button('Practice →',()=>sample(item))
  practice.setAttribute('aria-label','Practice a question related to '+term)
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
 el('practiceArea').hidden=show
 el('glossary').hidden=!show
 el('summary').style.display=show?'none':''
 el('studyLink').setAttribute('aria-current',show?'false':'page')
 el('kwLink').setAttribute('aria-current',show?'page':'false')
 if(show)listTerms()
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',switchSection)
switchSection()
