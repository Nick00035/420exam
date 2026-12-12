// Medium sets keep their four applications and true/false item. Easy and Hard sets use a final true/false row when its key is 1 or 0; otherwise it is multiple choice.
const topics=['Foundations','Crime theories','Social learning','Prevention & data','Hacking & fraud','Online abuse','Child safety','Conflict & piracy']
const bank=[]
function set(title,source,pool,rows,difficulty='Medium',topicOverride=null){
 const choices=pool.split('|')
 rows.trim().split('\n').forEach((row,i)=>{
 const [key,q,why]=row.split('|')
 const isTF=i===4&&(difficulty==='Medium'||key==='0'||key==='1')
 const options=isTF?['True','False']:choices.slice()
 const answer=isTF?(key==='1'?'True':'False'):options[Number(key)-1]
 let seed=(bank.length+1)*17231
 if(!isTF)for(let j=options.length-1;j>0;j--){seed=seed*16807%2147483647;let k=seed%(j+1);[options[j],options[k]]=[options[k],options[j]]}
 bank.push({id:bank.length,topic:topicOverride??Math.floor(bank.length/25),difficulty,title,source,q,why,options,answer})
 })
}
set('Crime and norms','Sessions 1–2','Crime only|Deviance only|Both crime and deviance|Neither crime nor deviance|A formal sanction',`
2|A student posts a movie spoiler in a forum where members expect everyone to keep the ending secret. The post is legal. How would a sociologist classify it?|The member broke a social norm without breaking a criminal law.
3|A student steals a classmate’s identity. The law prohibits identity theft, and the student’s peers condemn it. How would you classify the act?|Both the group norm and the criminal law prohibit the act.
1|Members of a private club encourage an activity that criminal law prohibits. If you judge deviance by the club’s norms, how would you classify the activity?|A crime can conform to a particular group’s expectations.
4|An instructor encourages students to share a textbook that the author has made free to distribute. Sharing it is legal. How would you classify a student’s decision to send a copy to a friend?|Neither standard has been violated.
1|Someone can break a social norm without breaking the law.|Violating a social norm is sufficient for deviance.
`)
set('Fields of study','Session 1','Sociology|Criminology|Psychology|Usable security|A subculture',`
4|A team tests two versions of an app to see which makes it easier to keep a profile private. What field does this study illustrate?|Usable security examines how design affects security decisions.
2|Which discipline focuses on why people commit crimes, who experiences them and how society responds?|Criminology focuses specifically on crime and reactions to it.
1|Researchers study how families, schools and religious institutions shape community norms. Which discipline best describes their work?|Sociology studies social structures, groups and relationships.
5|Members of a gaming forum develop their own slang, initiation rituals and ways of earning respect. What have they formed?|A subculture has distinctive shared meanings and practices.
1|Studying how impulsivity affects a person’s decisions is an example of a psychological approach.|Individual thought and behavior are central to psychology.
`)
set('Wall’s typology','Session 2 · Slide 11','Cyber-trespass|Cyber-deception or theft|Cyber-porn or obscenity|Cyber-violence|None of these four',`
2|A seller collects deposits for nonexistent apartments. Under Wall’s typology, how would you classify the offense?|The offender obtains money through deception.
1|Someone enters a restricted database without permission but does not steal or alter anything. Which of Wall’s categories applies?|Crossing the boundary is the defining act of trespass.
4|A group sends threats to intimidate a classmate. Which of Wall’s categories covers this behavior?|Wall includes harmful or threatening communications in cyber-violence.
3|Which of Wall’s categories covers offenses involving obscene material?|Wall groups content of this kind under obscenity.
1|Under Wall’s typology, a fake online sale still counts as cyber-deception even if the buyer feels distressed afterward.|Financial fraud falls under deception even when the loss causes distress.
`)
set('Technology’s role','Session 2 · Slides 11–12','Cyber-dependent|Cyber-enabled|Both by definition|Neither|Insufficient information',`
2|A fundraising scam that once relied on door-to-door visits now reaches thousands through social media. What type of cybercrime is it?|The fraud already existed. Online distribution increases its reach.
1|An attack makes an online service unavailable by disrupting the computers that run it. How would you classify the offense based on the role of technology?|The computers are both the means and the target. This offense could not exist without them.
5|A police report mentions a laptop at the scene but says nothing about how anyone used it. What can you conclude about the role of technology in the offense?|Possession of a device tells us nothing about its role in the crime.
4|A thief takes a paper notebook from an unattended desk. No digital device is involved. How does the offense fit the cyber-dependent and cyber-enabled categories?|The scenario describes a traditional theft without a digital component.
1|The same fake fundraiser can be classified as cyber-enabled crime and as cyber-deception.|The frameworks classify different aspects of the same act.
`)
set('Evaluating theory','Session 4 · Slides 3–4','Logical consistency|Scope|Parsimony|Testability|Empirical validity',`
4|A researcher insists that crime going up, down or staying the same would all prove the theory. Which quality does the theory lack?|A testable explanation must allow some evidence to count against it.
5|A theory predicts that harsher penalties will reduce crime. Several well-designed studies find no reduction. Which criterion do those findings call into question?|The theory can be tested, but the results undermine its empirical support.
3|Two theories explain the same evidence equally well. Which criterion favors the one that needs fewer assumptions?|Parsimony favors the explanation with fewer unnecessary assumptions.
2|A theory explains why teenagers offend. A researcher asks whether it can also explain adult offending. Which aspect of the theory is the researcher examining?|Scope concerns the behaviors and populations a theory covers.
0|If a theory’s claims do not contradict each other, the theory must also be useful in practice.|A coherent theory may still offer little guidance for real decisions.
`)
set('Merton’s adaptations','Session 3 · Slide 5','Conformity|Innovation|Ritualism|Retreatism|Rebellion',`
2|A runner wants to win a championship but breaks the rules to do it. Which of Merton’s adaptations describes the runner’s choice?|The runner keeps the accepted goal of winning but rejects the approved means.
3|An employee gives up on getting promoted but still follows every workplace rule. Which of Merton’s adaptations does this illustrate?|Ritualism retains the routine while scaling back the success goal.
5|A group rejects wealth as the measure of success and replaces competition for promotions with a system that rewards community service. Which of Merton’s adaptations describes this change?|Replacement of both goals and means separates rebellion from retreatism.
4|A person gives up on conventional success, stops pursuing it through work or school and withdraws from society. Which of Merton’s adaptations applies?|Retreatism involves rejecting both and withdrawing.
1|In Merton’s model, a student who earns a degree by completing the required work illustrates conformity.|Conformity accepts both elements.
`)
set('Sources of strain','Chapter 13 · Agnew','Blocked goal|Loss of a positive stimulus|Presentation of a negative stimulus|Imitation|Differential reinforcement',`
2|A student’s closest friend moves away. Under Agnew’s theory, what kind of strain does the student experience?|The student loses regular contact with someone they value.
1|A student works toward admission to a competitive program but never gets in. Which type of strain does Agnew describe here?|The desired outcome was never reached.
3|A student starts receiving threatening messages each morning. What type of strain does the arrival of these messages represent?|An unwanted experience has been introduced.
4|Two teammates lose a competition. One watches the other protest the result and repeats the same protest. Which learning process explains the second teammate’s response?|Imitation explains how the response was learned. Strain explains the pressure.
0|According to Agnew, anyone who experiences a major loss will turn to crime.|Coping resources and social controls influence the response.
`)
set('How strain is experienced','Session 3 · Slides 7–9','Objective strain|Subjective strain|Vicarious strain|Anticipated strain|Structural strain in Merton’s model',`
3|A student feels distressed after seeing a friend repeatedly bullied. What term describes strain that comes from witnessing someone else’s experience?|Vicarious strain arises through someone else’s experience.
4|A worker fears losing their job in next month’s layoffs. What type of strain comes from expecting a future setback?|The feared event lies in the future.
2|Two students get the same critical feedback. One shrugs it off and the other feels devastated. Which concept accounts for their different reactions?|Subjective strain depends on how the person experiences the event.
1|A survey asks whether most people in a community would find an event upsetting. Which type of strain does this measure?|Objective strain uses the group’s typical judgment.
1|Merton’s original theory helps explain why crime rates can differ across societies that offer unequal opportunities for success.|His explanation centers on social structure and cultural goals.
`)
set('Personality','Session 3 · Slides 10–11','Openness|Conscientiousness|Extraversion|Agreeableness|Neuroticism',`
2|A classmate keeps a detailed calendar, meets deadlines and follows through on promises. Which Big Five trait best describes them?|Organization and dependability point to conscientiousness.
5|Which Big Five trait describes a tendency to feel anxious or easily upset?|Neuroticism appears in both frameworks.
1|A student enjoys unfamiliar ideas and seeks out new experiences. Which Big Five trait does this suggest?|Openness concerns curiosity and receptiveness to new experiences.
4|A personality test asks how readily a person cooperates and compromises. Which Big Five trait is it measuring?|Agreeableness concerns interpersonal cooperation.
1|Extraversion and neuroticism appear in both Eysenck’s PEN model and the Big Five.|PEN includes psychoticism. The Big Five do not.
`)
set('Choosing an explanation','Chapter 13 · Theories of cybercrime','Low self-control|General strain|Merton’s structural strain|Social learning|Routine activity',`
1|A player spends money meant for rent on an in-game reward because they want it immediately. Which theory best explains why the immediate payoff outweighs the later cost?|Immediate gratification and limited concern for consequences fit low self-control.
2|A worker misses a promotion and responds to the frustration by damaging company property. Which theory explains how anger can lead to offending?|Agnew connects strain to emotion and coping.
3|Researchers compare crime rates in societies that emphasize wealth equally but offer different opportunities to earn it legally. Which theory focuses on these differences between societies?|The unit of interest is the structure of society.
4|Friends teach a newcomer that cheating is acceptable and praise them for doing it. Which theory explains both the belief and the reward?|Peers supply definitions and rewards.
0|Spending months planning an offense for a distant payoff is a good example of seeking immediate gratification.|A simple act with an immediate payoff better illustrates that mechanism.
`)
set('Akers’ social learning theory','Session 5 · Slides 14–16','Differential association|Definitions|Imitation|Differential reinforcement|Anticipated strain',`
1|A study measures how often teenagers spend time with close friends who break the law. Which part of Akers’ theory does this measure?|Close peer relationships supply the context for learning.
2|“Copying software is fine if the company can afford the loss.” What would Akers call this attitude?|Definitions are attitudes about the acceptability of conduct.
3|A child sees an adult act aggressively toward a toy. Later, the child repeats the same actions without being coached. Which of Akers’ four concepts best describes the repetition?|Imitation means reproducing behavior after seeing someone else perform it.
4|A student stops sharing pirated files after repeated account suspensions outweigh the approval of friends. Which part of Akers’ theory explains that decision?|Differential reinforcement includes both rewards and punishments. Here the costs outweigh the social benefits.
1|According to Akers, expecting friends to approve of an act can influence someone before they do it.|Expected rewards and punishments can also guide behavior.
`)
set('Observation and consequences','Session 5 · Bandura and the Bobo doll reading','Direct reinforcement|Vicarious reinforcement|Imitation|Self-efficacy|Outcome expectation',`
2|Watching another student earn a prize makes you more likely to volunteer. What kind of reinforcement did you experience?|The consequence happens to a model rather than the observer.
1|Your instructor praises you for contributing to a discussion. You start participating more often. Which learning process does the praise illustrate?|The feedback was a consequence of your own behavior.
4|A student thinks, “I know how to report this incident, even if the form is complicated.” Which concept describes that confidence?|Self-efficacy concerns confidence in performing an action.
5|A student thinks, “If I report this incident, the moderators will intervene.” What does Bandura call this belief about the result?|The expected result differs from confidence in carrying out the action.
1|A child can learn by watching an adult even if nobody rewards the child for copying the behavior.|A model can supply a behavior before any direct reward occurs.
`)
set('Neutralization','Session 4 · Slide 8','Denial of responsibility|Denial of injury|Denial of the victim|Condemnation of the condemners|Appeal to higher loyalties',`
2|“I returned the equipment before anyone missed it, so borrowing it without asking didn’t hurt anyone.” Which technique of neutralization is this?|The speaker excuses the act by claiming it caused no harm.
3|“That company cheats its customers. It had this coming.” Which technique of neutralization is the speaker using?|The speaker claims the company deserved the harm because of how it treats customers.
4|“The administrators who punished me break their own rules every day.” Which technique of neutralization is this?|Attention shifts to the alleged hypocrisy of the critics.
5|“Keeping my team together mattered more than following the rules.” Which technique of neutralization is this?|Loyalty to a group is placed above the ordinary rule.
1|A person who says “They forced me to do it” is denying responsibility.|The speaker attributes the act to forces outside their control.
`)
set('Moral disengagement','Session 5 · Bandura','Euphemistic labeling|Advantageous comparison|Displacement of responsibility|Diffusion of responsibility|Moral justification',`
1|A manager calls falsifying records “cleaning up the numbers.” Which of Bandura’s mechanisms makes the misconduct sound acceptable?|Euphemistic labeling replaces a direct description of wrongdoing with milder language.
2|“We only insulted them. Other groups have done far worse.” Which mechanism of moral disengagement does this illustrate?|The speaker minimizes an act by comparing it with a worse one.
3|A staff member blames a supervisor for a decision because the supervisor gave the order. Which of Bandura’s mechanisms applies?|Displacement shifts responsibility to an authority figure.
4|“Hundreds of us took part, so no one person can be blamed.” Which mechanism of moral disengagement does this illustrate?|Diffusion divides responsibility across participants.
0|Bandura would call “I broke the rules for a good cause” an advantageous comparison.|This is moral justification. An advantageous comparison would contrast the act with something worse.
`)
set('Comparing frameworks','Sessions 4–5 · Application','Denial of responsibility|Displacement of responsibility|Denial of injury|Differential association|Imitation',`
1|“My friends threatened to kick me out unless I joined in. I had no choice.” Under Sykes and Matza, how is the speaker excusing the act?|Within neutralization theory the person denies control over the act.
2|An employee says the person who gave an order bears all the blame for carrying it out. What does Bandura call this?|Bandura calls the transfer to an authority displacement.
4|According to Sutherland, how do people learn justifications for crime from those closest to them?|Differential association emphasizes intimate social contacts.
5|An athlete learns a new celebration by watching another player and copying the movements. Which concept explains how the athlete learned it?|The action matches an observed model.
0|A person must permanently reject society’s values before using a technique of neutralization.|The theory explains how people can drift into misconduct while retaining conventional beliefs.
`)
set('Routine activity theory','Session 9 · Slide 4','Motivated offender|Suitable target|Absence of a capable guardian|Specific deterrence|General deterrence',`
3|A marketplace stops staffing its overnight fraud desk. The same buyers and sellers still use the site. Which condition in routine activity theory has changed?|Effective oversight is absent during the overnight period.
2|A platform makes valuable items easier to see and easier to resell. Which element of routine activity theory describes why thieves now find those items more attractive?|The items have become more visible and desirable targets.
1|A store has valuable merchandise and no one watching it. According to routine activity theory, what else must be present for theft to occur?|A suitable target and lack of supervision create an opportunity. A motivated offender is the third element.
4|A seller stops posting fake listings after serving a suspension. Which kind of deterrence changed that seller’s behavior?|The punished person changes their own behavior.
0|According to routine activity theory, a willing offender is enough for a crime to occur even when there is no suitable target.|A suitable target and lack of capable guardianship also matter.
`)
set('Situational prevention','Sessions 7 and 9','Increase effort|Increase risks|Reduce rewards|Reduce provocations|Remove excuses',`
1|A campus adds locks to shared equipment so stealing it takes more work. Which situational prevention strategy does this illustrate?|More work raises the effort required.
2|A library assigns staff to watch the exit so anyone taking books without checking them out is more likely to be seen. Which prevention strategy is this?|Extra supervision raises the likelihood of detection.
3|A forum stops awarding points for posts that violate its rules. Which prevention strategy takes away the incentive to post them?|Removing the benefit reduces the reward.
4|A discussion board asks users to take a short break when an argument gets heated. Which prevention strategy aims to reduce anger?|The intervention addresses emotional provocation.
1|Showing users a rule before they post makes it harder for them to claim they did not know it.|Explicit expectations reduce ambiguity about permitted conduct.
`)
set('Deterrence','Session 10 · Slides 4–6','Certainty|Celerity|Severity|General deterrence|Specific deterrence',`
2|Two colleges impose identical penalties for cheating. One acts the next day and the other waits until the end of the semester. Which aspect of deterrence differs?|Celerity refers to swiftness.
1|A student thinks the chance of getting caught has risen from 10% to 80%. Which element of deterrence has changed?|Certainty concerns the probability of consequences.
3|An account suspension increases from one day to one month. Which aspect of punishment changed?|The punishment became harsher.
4|Several students stop cheating after seeing a classmate suspended. What type of deterrence explains the classmates’ response?|The sanction affects observers.
1|Specific deterrence asks whether a penalty discourages the person who received it from offending again.|Specific identifies the person affected. Speed is celerity.
`)
set('Crime data sources','Session 10 · Slides 11–17','NIBRS|NCVS|IC3|Offender self-report survey|None of these sources alone',`
1|An analyst wants to compare the offenses and victims that police recorded within the same incident. Which national data source provides that level of detail?|NIBRS records detailed law enforcement incident data.
2|A researcher wants to estimate how often households experience theft, including cases that never reach police. Which national survey should the researcher use?|The NCVS asks people about victimization directly.
3|A business owner wants to file an internet fraud complaint directly with the FBI. Which option should they choose?|IC3 receives internet crime complaints.
4|Researchers ask students anonymously how often they personally broke the law last year. Which method are they using?|Respondents report their own offending.
0|To find the number of distinct fraud cases, researchers can simply add every IC3 complaint to every police report.|A victim can report the same event through multiple channels.
`)
set('Measurement problems','Session 10 · Crime measurement','Dark figure of crime|Recall error|Selection bias|Double counting|Classification inconsistency',`
1|A theft goes unnoticed and never appears in police statistics. What term describes crimes missing from official counts?|Official counts omit undetected or unreported offenses.
2|A survey covers only the past month. Someone includes an incident from last year because they remember the date incorrectly. What kind of error is this?|The respondent misremembers when the event occurred.
3|A researcher surveys only members of a fraud support group and uses the results to estimate fraud across campus. What is the biggest problem with this sample?|The recruitment process favors people with fraud experiences.
5|One agency records a fake online sale as theft and another records the same type of incident as fraud. Why is it hard to compare their totals?|Different coding practices make similar incidents appear different.
0|If complaints double, the number of crimes must have doubled too.|Changing awareness and reporting behavior can also increase complaints.
`)
set('Hacker history','Sessions 13–14','Phone phreaking|Early hacker ethic|Commercial security industry|Crime as a service|Digital vigilantism',`
1|What was the 1970s practice of exploring how telephone networks worked called?|Phone phreaking centered on telephone systems.
2|A computer club judges members by what they build and encourages them to share knowledge freely. Which tradition does this reflect?|Early hacker communities often valued knowledge and demonstrated skill.
3|During the 1990s, companies began hiring specialists to test and protect their computer systems. Which development in hacker history does this illustrate?|Security expertise was becoming a commercial profession.
4|Criminals can pay for technical services they lack the skills to develop themselves. What is this business model called?|Service markets separate the provider’s expertise from the customer’s.
0|The main thing all early hackers had in common was a desire to make money.|Curiosity, reputation and technical challenge were also important.
`)
set('Rogers’ typology','Session 13 · Hacker typologies','Newcomer|Coder|Old guard hacker|Internal|Professional criminal',`
1|In Rogers’ typology, who relies on ready-made tools without understanding much about how they work?|Rogers associates newcomers with reliance on existing tools.
2|One member of a group develops the programs the rest of the group uses. Under Rogers’ typology, which role best describes that member’s contribution?|The coder’s defining contribution is writing code.
3|An experienced hacker values intellectual challenge and free access to knowledge more than profit. Which category in Rogers’ typology best describes this motivation?|Old guard hackers prize technical exploration.
4|An employee misuses access that comes with their job. Which category in Rogers’ typology describes the employee’s relationship to the organization?|Internals have an organizational relationship to the target.
0|Knowing how skilled a hacker is tells you whether they are motivated by money or politics.|Different motives can accompany the same level of skill.
`)
set('Fraud categories','Scammers and Types of Scams · Slides 6–16','Consumer investment fraud|Products and services fraud|Employment fraud|Prize or grant fraud|Phantom debt collection',`
5|A caller demands repayment of a debt the person never owed. What type of scam is this?|A fictitious obligation is the distinguishing clue.
3|A recruiter charges applicants a placement fee for jobs that do not exist. What type of fraud is this?|The central promise is employment.
4|Someone is told they won a contest but must pay a fee to collect the winnings. What type of fraud is this?|The promise of prize money drives the payment.
2|An online store collects payments for phones it never intends to ship. What type of fraud is this?|The buyer expects a product in exchange for payment.
1|A fake retailer can request payment in cryptocurrency without committing investment fraud.|The promised benefit determines the category. Payment method is context.
`)
set('Fraud case analysis','Scammers and Types of Scams · Slides 7–16','Charity fraud|Relationship or trust fraud alone|Combined relationship and investment fraud|Investment fraud without a relationship component|Phantom debt collection',`
3|A supposed close friend spends weeks earning a retiree’s trust, then persuades them to invest in a fictional business. Which answer accounts for both parts of the scam?|The personal bond builds trust, and the promise of a financial return gives the target a reason to invest.
1|A fake disaster relief fund collects money from people who want to help families rebuild their homes. Which type of fraud is this?|The donor intends to help a charitable cause.
2|An online romantic partner invents a family emergency and asks for money. There is no promise of a return. Which type of fraud is this?|The relationship itself motivates the payment.
4|A fake brokerage advertises guaranteed returns to strangers. Buyers invest directly without ever speaking to a representative. Which type of fraud is this?|The target expects gains on invested funds.
0|If a new trading platform lets a customer withdraw a small amount, the customer can safely conclude that the platform is legitimate.|A small payout can build confidence before larger requests.
`)
set('Persuasion principles','Online Fraud · Slides 9–20','Reciprocity|Scarcity|Authority|Commitment and consistency|Social proof',`
5|A shopper trusts an unfamiliar store because thousands of people appear to have given it five stars. Which persuasion principle explains that trust?|People may treat group behavior as evidence when uncertain.
4|A volunteer agrees to a small request, then accepts a larger one because they want to stand by their earlier decision. Which principle explains the second decision?|The pressure comes from staying consistent with a prior decision.
1|A fundraising letter includes a small gift. The recipient feels they owe the sender a donation. Which persuasion principle explains that feeling?|Reciprocity creates a perceived debt.
3|A caller claims to be a bank executive. The listener complies because of the caller’s supposed rank. Which persuasion principle is at work?|The request draws power from perceived authority.
0|An ad that says “Only two seats left” relies mainly on the persuasion principle of liking.|Limited availability signals scarcity. Liking relies on affinity.
`)
set('Online interpersonal harm','October 29 and November 3 · Course definitions','Cyberbullying|Cyberharassment|Cyberstalking|Digital self-harm|Ordinary disagreement',`
1|A group of middle school students repeatedly humiliates a classmate in a group chat. The classmate has little ability to respond. What term does the course use for this pattern?|The course emphasizes repeated intentional harm between minors and a power imbalance.
2|One adult sends another a single insulting message. There are no threats or further contact. Which course term best describes the incident?|Harassment can encompass a single abusive incident.
3|A stranger repeatedly threatens a journalist online and sends messages describing where the journalist has been. The journalist fears for their safety. Which course term best describes this pattern?|Repeated threatening conduct and fear distinguish stalking from an isolated insult.
4|A student anonymously posts cruel comments about themselves and makes it look as though someone else wrote them. What is this behavior called?|The author and the apparent target are the same person.
1|An online disagreement between two teenagers does not by itself establish cyberbullying.|Age alone does not establish intentional, repeated harm.
`)
set('Audience and impact','October 29 · Cyberbullying','Power imbalance|Persistence|Anonymity|Underreporting|Overlap with offline victimization',`
1|A student can rally hundreds of followers against a classmate who has little support. What does this difference in influence create?|Unequal social reach can make it difficult for the target to respond.
2|An embarrassing video remains online for years and keeps resurfacing. Which feature of online content explains why the harm can continue?|Content can remain accessible beyond the original incident.
3|A student receives abusive messages but has no way to identify the sender. What feature of online communication does this illustrate?|The author’s identity is concealed.
4|Students keep quiet about harassment because they fear their parents will take away their phones. How does this affect official complaint counts?|Unreported incidents are absent from complaint counts.
1|The same student can experience bullying both at school and online.|Offline and online experiences can overlap.
`)
set('Evidence in a case','November 3 · Slides 3–10','Repeated conduct and fear for safety|The participants’ ages|The author and target are identical|The size of the audience|The platform’s brand',`
1|A moderator is reviewing a complaint about one hostile post. Which new finding would most strongly support a cyberstalking classification?|A pattern of threats or frightening conduct supports the more specific classification.
2|A school is deciding whether to call an incident cyberbullying or use the broader term cyberharassment. Which detail matters under the course definitions?|The course uses age to distinguish these terms.
3|A counselor suspects that an anonymous attack on a student may be digital self-harm. Which finding would most strongly support that conclusion?|The target authored the anonymous abuse.
4|A counselor wants to know how many people could have seen an embarrassing post. Which detail would best answer that question?|Audience size indicates how many people might see the content.
0|Knowing which app someone used is enough to decide whether their conduct was cyberstalking.|Classification depends on behavior, repetition and harm.
`)
set('Intimate partner violence','November 3 · Slides 12–20','Tension building|Abusive incident|Reconciliation|Calm|No fixed stage can be inferred',`
3|After an abusive incident, a partner apologizes and promises to change. Which stage of the cycle of abuse does this illustrate?|Reconciliation follows the incident in this model.
4|After a couple reconciles, daily routines resume and the relationship seems stable for a while. Which stage of the cycle does this describe?|A period of calm can precede another buildup.
1|Arguments become more frequent, and one partner feels they must be careful about every word to avoid an outburst. Which stage of the cycle does this suggest?|The model describes mounting tension before the incident.
5|A case report documents a relationship over several months but gives no timeline for the episodes of abuse. Can you identify the couple’s current stage in the cycle?|A pattern over several months does not tell you what is happening at a particular moment.
0|Every abusive relationship follows the same four stages in exactly the same order.|The model illustrates a possible recurring pattern, not a universal rule.
`)
set('Technology and control','November 3 · Slides 12–20','Mutual coordination|Coercive monitoring|Financial control|Social isolation|Continued harm after separation',`
2|A partner demands screenshots of every conversation and threatens consequences for refusing. How is technology being used here?|The threat removes the other person’s freedom to decide what to share.
1|Two partners choose to share arrival times when traveling. Either can stop at any time without consequences. What does this arrangement illustrate?|Voluntary, revocable sharing supports coordination.
3|One partner locks the other out of their joint bank account to prevent them from buying necessities. Which form of control does this illustrate?|Restriction of access to money is financial control.
4|A partner pressures someone to stop communicating with family and friends. What is the most immediate effect?|The pressure reduces access to social support.
0|Technology can no longer be used to control a partner once the relationship has ended.|Monitoring or harassment can continue or escalate after separation.
`)
set('Krone’s typology','November 10 · Slides 12–16','Browser|Trawler|Non-secure collector|Secure collector|Distributor',`
2|A case initially classified as browsing is reassessed when evidence shows a deliberate search on the open web. No trading occurred. Which of Krone’s categories now fits?|A trawler actively searches the open web. A browser comes across material by chance.
1|Someone comes across abuse material by accident and keeps it. What does Krone call this category?|A browser encounters it by chance and keeps it.
3|In Krone’s typology, which type of collector trades material in open groups?|The lecture calls a collector in open exchanges non-secure.
4|In Krone’s typology, which type of collector trades only in restricted groups?|The term secure describes the closed setting of the exchange.
1|Under Krone’s typology, a person may trade material mainly to expand a collection rather than to distribute it.|The lecture distinguishes exchanging to collect from sharing as the primary activity.
`)
set('Roles and harms','November 10–12 · Online child safety','Groomer|Physical abuser|Producer|Distributor|Private fantasy category',`
1|Which of Krone’s categories focuses on building a relationship with a child for the purpose of exploitation?|The defining behavior is establishing exploitative contact.
3|In Krone’s typology, which role describes a person whose primary activity is recording abuse?|Production centers on making a record of the abuse.
4|Which of Krone’s roles describes someone whose main activity is sharing abuse material with others?|Distribution centers on sharing.
2|Which of Krone’s roles applies when the main offense is direct physical abuse and recording it is secondary?|The classification follows the primary conduct.
1|A single case can involve more than one role in Krone’s typology.|The categories describe behaviors that can overlap.
`)
set('Recognizing digital harms','November 12 · Slides 9–14','Sextortion|Sharenting|Deceptive design|Digital self-harm|Doxxing',`
1|A person threatens to release intimate images unless the target pays. What is this form of coercion called?|The threatened disclosure is used as leverage to extract payment.
2|A child discovers that a parent has kept a public blog about the child’s life since birth. What term describes the parent’s posting habit?|Sharenting creates a digital record about a child through adult posts.
3|A game makes the purchase button prominent but hides the option to decline in faint text. Which concept explains how the interface steers a player toward paying?|Deceptive design makes it easier to take the action the company wants than to make an informed choice.
5|A stranger posts another person’s private address online without consent. What is this act called?|Doxxing involves exposing personal identifying information.
0|A threat to share intimate images counts as sextortion only if the person demands money.|Demands may involve other forms of coercion as well.
`)
set('Safety by Design','November 12 · Slide 17','Service provider responsibility|User empowerment and autonomy|Transparency and accountability|User responsibility alone|None of the three principles',`
1|A platform automatically limits who can message new teenage users. Which Safety by Design principle puts the duty to reduce risk on the company?|The provider assumes responsibility for reducing foreseeable risk.
2|A user can easily block unwanted contacts and choose who can see their profile. Which Safety by Design principle gives users that control?|Usable controls give people agency over their experience.
3|A platform publishes how often it removes content and how often appeals succeed. Which Safety by Design principle does this illustrate?|Public explanations and measurable outcomes support accountability.
4|A company leaves risky defaults in place and tells families they must handle every safety issue themselves. Which approach has the company taken?|Shifting the entire burden to users conflicts with provider responsibility.
0|Under Safety by Design, a platform should wait until a user reports harm before it considers how to prevent it.|Design decisions can address foreseeable risks before incidents occur.
`)
set('Design case review','November 12 · Genshin Impact discussion','Price transparency|Probability disclosure|Parental authorization|Data minimization|Accessible reporting',`
1|Parents cannot tell how much a bundle of game tokens costs in dollars. Which design change would address that problem?|Showing the real price reduces the need for conversions.
2|Players cannot tell how likely they are to receive a rare reward from a purchase. Which disclosure would help them decide whether to buy?|Clear odds communicate the likelihood of each outcome.
3|A game requires a caregiver to approve a child’s purchase. What kind of safeguard is this?|Authorization addresses who approves the transaction.
4|A weather app requests only a city instead of a precise home address. Which privacy principle does this illustrate?|Data minimization limits collection to what is needed.
0|Showing the odds of winning a rare game item tells players exactly how much each attempt costs in dollars.|Likelihood and price are separate pieces of information.
`)
set('Conflict and motive','Cyberterrorism and Conflict · Slides 5–10','Hacktivism|Cyberterrorism under the lecture test|Strategic cyberwarfare|Financially motivated crime|Insufficient evidence',`
1|Protesters use an online campaign to press for a policy change. The campaign generates debate but no widespread fear. Which term best describes it?|Political advocacy can motivate hacktivism without meeting both terror criteria.
2|An online campaign aims to frighten the public into supporting a political demand. It causes widespread fear across the country. Which category passes the lecture’s two-part test?|The lecture asks for social or political ideology and widespread public fear.
3|A government uses digital operations to support a military campaign against another state. Which course term best describes those operations?|The strategic military objective points to cyberwarfare.
4|A group disrupts a hospital solely to collect a ransom. The incident frightens the public. Which classification is supported by the group’s stated goal?|Serious harm alone does not supply the missing ideological motive.
0|An online attack qualifies as cyberterrorism simply because it targets a government website.|The identity of the target cannot establish both conditions.
`)
set('Digital piracy','November 24 reflection · Sessions 4–5','Access barriers|Definitions favorable to piracy|Differential reinforcement|Denial of injury|Appeal to higher loyalties',`
1|A film is unavailable for legal purchase or streaming in a viewer’s region. Which factor could make piracy more attractive in this situation?|Limited availability increases the difficulty of lawful access.
2|Members of a forum teach each other that unauthorized copying is acceptable when a subscription costs too much. What would Akers call this shared belief?|Definitions convey when group members see conduct as acceptable.
3|A student shares fewer unauthorized copies after friends stop giving them credit for finding rare releases. Which learning process explains the change?|When a social reward disappears, the behavior it encouraged may become less frequent.
5|“Getting my classmates the reading was more important than following the rules.” Which technique of neutralization is this?|The explanation prioritizes classmates over the ordinary rule.
1|A friend’s reassurance can make an unauthorized download seem safer without changing the actual risk.|Reassurance may change perceived risk without changing the underlying hazard.
`)
set('Digital vigilantism','December 1 · Doxxing case discussion','Doxxing without clear vigilantism|Digital vigilantism involving doxxing|Formal reporting|Routine platform moderation|Insufficient evidence of any of these',`
2|A crowd posts a suspected wrongdoer’s private details and pressures an employer to fire them. Which option describes both the disclosure and the effort to punish?|Exposure and an effort to impose punishment outside formal procedures are both present.
1|Someone posts a stranger’s private information to gain followers. There is no evidence of an attempt to punish anyone. Which classification is supported?|The disclosure is clear, but the punitive motive has not been shown.
3|A witness sends evidence privately to an investigator instead of posting it online. How would you classify the witness’s action?|The witness uses an established reporting process.
4|A platform’s review team removes a post under its published rules. What type of response is this?|The platform acts through its ordinary enforcement procedure.
1|Even when members of an online group agree on a suspect’s identity, they can still accuse the wrong person.|Group agreement does not establish that the identification is accurate.
`)
set('Insider risk','Supplemental review · Week 15','Accidental disclosure|Negligent handling|Intentional misuse for profit|Intentional sabotage|External misconduct only',`
1|A software error displays confidential records to the wrong team even though a staff member follows the approved procedure. How should the unintended exposure be classified?|The facts establish an accidental disclosure. They provide no evidence that the employee ignored a precaution.
2|An employee skips a required privacy check to save time. Confidential information becomes public by mistake. How would you classify the employee’s conduct?|The person disregarded a required precaution without intending the resulting harm.
3|A staff member knowingly uses confidential sales information to earn a personal commission. Which category best describes this behavior?|The employee intentionally exploits access for personal financial gain.
4|An employee deliberately destroys project files to bring operations to a halt. What type of insider incident is this?|The intended outcome is disruption.
0|An employee must intend to cause harm for an incident to count as an insider risk.|People with legitimate access can cause harm through mistakes as well as deliberate actions.
`)
set('Mixed case review','Application and review · Sessions 3–5 and 9','General strain theory|Social learning theory|Techniques of neutralization|Routine activity theory|Deterrence theory',`
1|After losing a place on a team, a student feels humiliated and vandalizes the team’s website. Which theory focuses on how the loss and anger contributed to the decision?|Agnew explains how losing something valued can create pressure to cope through offending.
2|A student joins a group that rewards rule breaking and soon adopts its attitudes. Which theory explains how the group influences the student?|Imitation and reinforcement are central to Akers.
3|A student defends cheating by saying the people enforcing the rules cheat too. Which framework calls this condemnation of the condemners?|Sykes and Matza describe how attacking critics can shift attention away from one’s own conduct.
4|A researcher studies when potential offenders and attractive targets meet without effective supervision. Which theory guides this research?|Guardianship changes opportunity in routine activity theory.
1|Adding supervision can make an offense harder to carry out and make potential offenders think they are more likely to get caught.|Different theories can explain different mechanisms of one intervention.
`)

// Easy and hard practice sets; the existing 200 questions are the medium mode.
const tierSets=[
["Easy","Crime and social norms","Sessions 1–2","Crime only|Deviance only|Both crime and deviance|Neither crime nor deviance|A formal sanction",`
2|A student breaks a club rule by wearing a rival team’s jersey. No law is broken. Which label fits?|The act violates a group norm but not criminal law.
1|A person takes a neighbor’s bicycle without permission, violating criminal law and community expectations. Which label fits?|The behavior is both criminal and deviant in this setting.
3|A forum member posts an unpopular opinion that is legal but against the forum’s norm. What is the best classification?|The norm is broken, but the law is not.
4|A legal, expected act violates neither criminal law nor the relevant group’s norm. Which choice fits?|Neither crime nor deviance applies in this example.
1|An act can be deviant even when it is not a crime.|A social norm can be broken without breaking a criminal law.
`,0],
["Easy","Fields of study","Session 1",`Sociology|Criminology|Psychology|Usable security|A subculture`,`
2|Which field focuses on crime, offending, victimization, and responses to crime?|Those are core subjects of criminology.
1|Researchers compare how social groups develop different norms. Which field best fits?|Sociology studies social relationships and group patterns.
3|A researcher studies how memory affects a person’s decision. Which field is most directly involved?|Psychology examines mental processes and behavior.
4|A design team studies whether privacy settings are easy for users to understand. Which field fits?|Usable security considers how design affects secure choices.
5|A gaming group shares unique slang and rituals within a wider culture. What is this group an example of?|A subculture has distinctive shared practices or meanings.
`,0],
["Easy","Wall’s cybercrime categories","Session 2 · Slide 11",`Cyber-trespass|Cyber-deception|Cyber-porn or obscenity|Cyber-violence|None of these four`,`
1|An attacker enters a protected server without permission. Which Wall category best fits?|Unauthorized boundary crossing is cyber-trespass.
2|A fake online shop tricks customers into paying for goods that do not exist. Which category fits?|The central conduct is deception for gain.
3|A person sends repeated online threats to frighten a target. Which category fits?|Threats and harmful interpersonal conduct fit cyber-violence.
4|An offense centers on prohibited sexually explicit material. Which category fits Wall’s typology?|Wall’s category is cyber-porn or obscenity.
1|Breaking into a system without permission is an example of cyber-trespass.|The defining feature is crossing a system boundary without authorization.
`,0],
["Easy","Technology’s role","Session 2 · Slides 11–12",`Cyber-dependent|Cyber-enabled|Both by definition|Neither|Not enough information`,`
1|A botnet attack requires computing devices and software to occur. How is it classified by technology’s role?|A cyber-dependent offense requires computing technology.
2|A traditional fraud scheme uses email to reach thousands of victims. How is it classified?|Technology expands a traditional offense’s reach.
1|An offense could not occur without a computer or network. Which label applies?|Cyber-dependent means the technology is necessary to the offense.
2|A crime existed before computers, but an app makes it faster and broader. Which label applies?|The technology enables greater reach or scale.
1|Cyber-dependent crime requires computing technology.|That is the defining distinction from cyber-enabled crime.
`,0],
["Easy","What a theory does","Session 4 · Slides 3–4",`An explanation|A list of incidents|A criminal statute|A survey result|A technology product`,`
1|What does a criminological theory provide?|A theory explains how concepts relate and why a pattern occurs.
2|A spreadsheet of reported crimes is best described as what?|Data list incidents; it does not by itself explain them.
1|A proposed account of why offending increases after a certain experience is a theory.|It offers an explanation that can be evaluated against evidence.
4|A new security app is not automatically a crime theory.|A product is not an explanatory framework.
1|A theory should be assessed using evidence and clear concepts.|A theory is not automatically correct because it sounds reasonable.
`,0],

["Easy","Merton’s adaptations","Session 3 · Slide 5",`Conformity|Innovation|Ritualism|Retreatism|Rebellion`,`
1|A person accepts conventional goals and uses approved means. Which adaptation is this?|Conformity accepts both conventional goals and means.
2|A person wants conventional success but uses illegal methods. Which adaptation fits?|Innovation keeps the goal while changing the means.
3|A person follows approved routines but gives up the original success goal. Which adaptation fits?|Ritualism keeps the means while lowering or abandoning the goal.
4|A person rejects conventional goals and means and withdraws. Which adaptation fits?|Retreatism rejects both without replacing them.
5|A group rejects existing goals and means and proposes alternatives to both. Which adaptation fits?|Rebellion replaces both parts of the system.
`,1],
["Easy","Agnew’s three sources of strain","Chapter 13 · Agnew",`Blocked goal|Loss of a positive stimulus|Presentation of a negative stimulus|Imitation|Differential reinforcement`,`
1|A person cannot reach an important goal through accepted means. Which strain is this?|A blocked goal is one of Agnew’s three sources.
2|A valued relationship ends and the person experiences distress. Which source fits?|This is the loss of a positive stimulus.
3|A person is repeatedly exposed to threatening messages. Which source fits?|A harmful condition is being presented.
4|A person copies a behavior after watching a peer. Which concept fits?|That is imitation, not one of Agnew’s three strain sources.
1|A blocked goal is one of the three major sources of strain in general strain theory.|Agnew also includes loss and negative stimuli.
`,1],
["Easy","Personality models","Session 3 · Slides 10–11",`OCEAN|PEN|Routine activity theory|Wall’s typology|NIBRS`,`
1|Openness, conscientiousness, extraversion, agreeableness, and neuroticism form which model?|OCEAN is the common acronym for the Big Five traits.
2|Psychoticism, extraversion, and neuroticism form which model?|Eysenck’s model is abbreviated PEN.
1|OCEAN describes five broad personality traits.|It is a personality model, not a crime classification.
2|PEN includes psychoticism, extraversion, and neuroticism.|These are the three dimensions named in Eysenck’s model.
1|A personality trait alone does not prove that someone will commit a crime.|Traits are explanatory factors, not a certain prediction of individual conduct.
`,1],
["Easy","Self-control theory","Chapter 13 · Theories of cybercrime",`Immediate gratification|Long-term planning|Capable guardianship|Certainty of punishment|Group definitions`,`
1|Self-control theory links low self-control most closely to what preference?|It emphasizes impulsive choices and immediate rewards.
2|A person carefully delays a reward to avoid later harm. Which option contrasts with low self-control?|Long-term planning reflects consideration of future consequences.
1|Low self-control is associated with impulsivity.|It does not mean every impulsive person commits crime.
3|A neighbor watching a home is an example of what concept?|A capable guardian is part of routine activity theory.
4|The likelihood of being caught is called what?|Certainty is a deterrence component, not the main idea of self-control theory.
`,1],
["Easy","Differential association and social learning","Sessions 4–5",`Differential association|Social learning theory|General strain theory|Self-control theory|Situational prevention`,`
1|Which theory emphasizes learning criminal behavior and definitions through interaction with close contacts?|Sutherland’s differential association focuses on learning in relationships.
2|Which theory adds definitions, imitation, and differential reinforcement to explain learned behavior?|Akers’ social learning theory includes these mechanisms.
3|A person faces a harmful experience and negative emotions. Which theory focuses on that process?|Agnew’s general strain theory analyzes strain and emotional responses.
4|A person favors immediate rewards despite later consequences. Which theory is most relevant?|Self-control theory emphasizes impulsivity and immediate gratification.
1|Learning behavior from close contacts is central to differential association.|Akers later expanded this account with social learning mechanisms.
`,1],

["Easy","Akers’ learning mechanisms","Session 5 · Slides 14–16",`Differential association|Definitions|Imitation|Differential reinforcement|Anticipated strain`,`
1|Frequent contact with peers who offend is which social learning mechanism?|Differential association concerns exposure to others.
2|Beliefs that make an action seem acceptable or wrong are called what?|Definitions are attitudes about conduct.
3|Copying a behavior after seeing someone do it is what?|Imitation is reproducing an observed behavior.
4|Rewards and punishments affect whether a behavior is repeated. Which mechanism is this?|Differential reinforcement tracks consequences.
5|Akers’ theory includes association, definitions, imitation, and reinforcement.|These are the four mechanisms emphasized in class.
`,2],
["Easy","Bandura and observational learning","Session 5 · Bandura and Bobo doll reading",`Observational learning|Direct reinforcement|Vicarious reinforcement|Outcome expectation|Self-efficacy`,`
1|Learning a behavior by watching a model is what?|Bandura calls this observational learning.
2|A consequence of your own action makes you more likely to repeat it. Which term fits?|Direct reinforcement follows the person’s own behavior.
3|You see another person rewarded and become more likely to copy them. Which term fits?|Vicarious reinforcement occurs by observing someone else’s consequence.
4|Belief about what will happen if you act is what?|Outcome expectation concerns expected consequences.
5|Seeing a model perform an action can teach the behavior without the observer immediately copying it.|Learning and performing are related but distinct.
`,2],
["Easy","Neutralization techniques","Session 4 · Slide 8",`Denial of responsibility|Denial of injury|Denial of the victim|Condemnation of the condemners|Appeal to higher loyalties`,`
1|“I had no choice; my friends made me do it.” Which technique is this?|The person shifts responsibility away from themselves.
2|“Nobody was harmed.” Which technique is this?|Denial of injury minimizes the harm.
3|“The target deserved it.” Which technique is this?|Denial of the victim claims the target was not a legitimate victim.
4|“The people criticizing me are hypocrites.” Which technique is this?|Condemning the critics shifts focus away from the act.
5|A person says loyalty to their group mattered more than the rule.|This is an appeal to higher loyalties.
`,2],
["Easy","Moral disengagement","Session 5 · Bandura",`Euphemistic labeling|Advantageous comparison|Displacement of responsibility|Diffusion of responsibility|Moral justification`,`
1|Calling an attack “just a prank” uses what technique?|Euphemistic labeling softens the description of harmful conduct.
2|Saying “at least what I did was not as bad as that” uses what technique?|Advantageous comparison makes conduct seem minor by comparison.
3|Blaming a harmful act on an authority’s order is what?|Displacement of responsibility assigns blame upward.
4|Claiming that everyone in a group is responsible can reduce personal blame through what?|Diffusion spreads responsibility among group members.
5|Saying harm was necessary for a worthy goal is what?|Moral justification presents the act as serving a good purpose.
`,2],
["Easy","Subculture and neutralization","Chapter 13 · Theories of cybercrime",`Subculture|Neutralization|Differential reinforcement|Cyber-dependent crime|Celerity`,`
1|A group has its own norms, shared language, and status rules. What does this describe?|These are features of a subculture.
2|A person offers an excuse to minimize their own rule breaking. What concept fits?|Neutralization is a way to excuse or justify conduct.
3|A group rewards a behavior, making it more likely to happen again. What concept fits?|Differential reinforcement explains the effect of rewards and punishments.
4|An offense requires computing technology to occur. What category fits?|That describes cyber-dependent crime.
1|A subculture’s shared norms can influence how members understand behavior.|Membership alone does not prove that members commit crime.
`,2],

["Easy","Routine activity theory","Session 9 · Slide 4",`Motivated offender|Suitable target|Absence of a capable guardian|Certainty of punishment|General strain`,`
1|A person willing to offend when an opportunity appears is which element?|This is the motivated offender.
2|An accessible item the offender views as attractive is which element?|That describes a suitable target.
3|No one monitors an unlocked device in a public area. Which element is missing?|The situation lacks capable guardianship.
4|The perceived likelihood of punishment is which deterrence factor?|That is certainty, not a routine activity element.
5|Routine activity theory highlights offender, target, and guardian conditions.|The convergence of all three affects opportunity.
`,3],
["Easy","Situational crime prevention","Sessions 7 and 9",`Increase effort|Increase risks|Reduce rewards|Reduce provocations|Remove excuses`,`
1|Adding a stronger lock makes unauthorized entry harder. Which technique is this?|The intervention increases effort.
2|Adding visible monitoring makes an offender more likely to be noticed. Which technique fits?|This increases perceived risk.
3|Blocking resale of stolen credentials reduces their value. Which technique is this?|It reduces the rewards of the offense.
4|Reducing conflict triggers in a heated setting uses which method?|This reduces provocations.
5|Clear rules make it harder to claim ignorance. Which method fits?|This removes excuses.
`,3],
["Easy","Deterrence","Session 10 · Slides 4–6",`Certainty|Celerity|Severity|General deterrence|Specific deterrence`,`
1|How likely someone believes they are to be caught is which factor?|Certainty is the perceived likelihood of punishment.
2|How quickly punishment follows an offense is which factor?|Celerity means swiftness.
3|How harsh the punishment is refers to which factor?|Severity concerns the intensity of the sanction.
4|A sanction discourages other people who hear about it. Which type is this?|General deterrence targets observers.
5|A sanction discourages the same person from reoffending.|That is specific deterrence.
`,3],
["Easy","Crime data sources","Session 10 · Slides 11–17",`NIBRS|NCVS|IC3|Offender self-report|All three first-listed sources measure exactly the same thing`,`
1|Which system collects incident data from participating law-enforcement agencies?|NIBRS is an incident-based law-enforcement data source.
2|Which survey asks people about victimization, including incidents never reported to police?|That is the NCVS.
3|Where can people report suspected internet crimes to the FBI?|IC3 is the Internet Crime Complaint Center.
4|A survey asks respondents to report their own offending. What source is this?|That is an offender self-report survey.
5|NIBRS, NCVS, and IC3 capture different kinds of information.|Their definitions and reporting processes differ.
`,3],
["Easy","Measurement limitations","Session 10 · Crime measurement",`Dark figure of crime|Recall error|Selection bias|Double counting|Classification inconsistency`,`
1|Offenses missing from official records because they were not detected or reported are the what?|They make up the dark figure of crime.
2|A respondent misremembers when an incident happened. What problem is this?|That is recall error.
3|The people who enter a sample differ systematically from the wider population. What is this?|That describes selection bias.
4|One event is counted in two overlapping databases. What is this?|That is double counting.
5|Different labels are applied to similar incidents across datasets.|This creates classification inconsistency.
`,3],

["Easy","Hacker identity and history","Sessions 13–14",`A technical skill with varied uses|A crime by definition|A nation-state role|A fraud type|A computer product`,`
1|What is the best broad description of hacking?|Hacking can be used for lawful or unlawful purposes.
2|A researcher is authorized to test a company’s network. Does the word “hacking” alone make it criminal?|Authorization and conduct matter.
1|Early hacker communities valued curiosity and technical experimentation.|The label has not always meant malicious criminal activity.
3|An attacker works for a government or military. What actor category may apply?|That affiliation may make the actor nation-state.
4|Someone uses false claims to obtain money online. Which topic fits?|That is online fraud, not a definition of hacking.
`,4],
["Easy","Vulnerabilities and attacks","Chapter 3 · Hacking",`Vulnerability|Exploit|Social engineering|Shoulder surfing|Authorization`,`
1|A weakness in software that could be abused is a what?|A vulnerability is a flaw or weakness.
2|A method that takes advantage of a weakness is a what?|An exploit uses a vulnerability.
3|Tricking an employee into revealing a password is what kind of approach?|Social engineering manipulates a person.
4|Watching someone type a password is what?|Shoulder surfing observes their keystrokes.
5|Permission from the system owner can distinguish a security test from unauthorized access.|Authorization is a key contextual fact.
`,4],
["Easy","Hacker roles","Session 13 · Hacker typologies",`Newcomer|Coder|Old guard hacker|Internal|Professional criminal`,`
1|A novice mainly relies on existing tools with limited understanding. Which role is this?|Rogers calls this a newcomer.
2|A person whose work centers on writing programs is which role?|That is the coder role.
3|A person motivated mainly by intellectual challenge is which role?|This describes the old guard hacker.
4|An actor misuses access from within an affected organization. Which role fits?|That is an internal actor.
5|A person motivated primarily by financial gain fits which role?|Rogers uses professional criminal for this role.
`,4],
["Easy","Fraud and scam categories","Scammers and Types of Scams · Slides 6–16",`Investment fraud|Employment fraud|Charity fraud|Products and services fraud|Phantom debt collection`,`
1|A scam promises large returns from a fake investment. What type is this?|That is investment fraud.
2|A fake recruiter asks for fees for a nonexistent job. What type is this?|That is employment fraud.
3|A false appeal collects donations for a nonexistent cause. What type is this?|That is charity fraud.
4|A seller accepts payment but never intends to deliver the advertised item. What type is this?|That is products and services fraud.
5|A caller demands payment for a debt the target does not owe.|That is phantom debt collection.
`,4],
["Easy","Scam persuasion","Online Fraud · Slides 9–20",`Reciprocity|Scarcity|Authority|Commitment and consistency|Social proof`,`
1|A scammer gives a small gift and then asks for a favor. Which principle is used?|Reciprocity can create a feeling of obligation.
2|An offer is framed as ending in ten minutes. Which principle is used?|Scarcity emphasizes limited time or availability.
3|A fake adviser claims expert status to gain trust. Which principle is used?|This relies on perceived authority.
4|A target is pressured to keep investing because they already committed money. Which principle fits?|Commitment and consistency connect later decisions to earlier ones.
5|A fake site displays fabricated user reviews. Which principle is used?|Social proof uses apparent approval from others.
`,4],

["Easy","Online abuse terms","Chapter 9 · Course definitions",`Cyberbullying|Cyberharassment|Cyberstalking|Digital self-harm|Ordinary disagreement`,`
1|Repeated intentional digital harm between minors is called what in this course?|That is the course definition of cyberbullying.
2|A single harmful online incident can fit which broad category?|Cyberharassment can include a single incident.
3|Repeated threatening conduct that creates fear for safety may fit what?|That pattern may be cyberstalking.
4|Someone anonymously posts harmful content about themselves online. What is this called?|That is digital self-harm.
5|Two people respectfully disagree once in a discussion.|A disagreement alone does not establish cyberbullying.
`,5],
["Easy","Cyberbullying behaviors","October 29 and November 3",`Flaming|Denigration|Impersonation|Outing|Exclusion`,`
1|An angry public online fight uses which tactic label?|Flaming involves hostile exchanges.
2|Posting false rumors to damage someone’s reputation is what?|That is denigration.
3|Pretending to be another person online is what?|That is impersonation.
4|Sharing someone’s private messages without consent is what?|That is outing.
5|Intentionally leaving someone out of an online group is what?|That is exclusion.
`,5],
["Easy","Interpersonal harm and impact","October 29 · Cyberbullying",`Power imbalance|Persistence|Anonymity|Underreporting|Cyber-dependent crime`,`
1|One person has an advantage that makes it harder for the target to respond. What is this?|That is a power imbalance.
2|A harmful post remains available and can resurface later. What feature is this?|Digital persistence can extend harm.
3|The perpetrator’s identity is concealed. What feature is this?|That is anonymity.
4|People experience harm but do not report it. What data issue results?|That is underreporting.
1|Cyberbullying usually involves an interpersonal relationship and is commonly cyber-enabled.|The technology facilitates an interpersonal harm.
`,5],
["Easy","Cyberstalking and digital self-harm","November 3 · Course definitions",`Threats or fear for safety|One rude comment|Anonymous self-posting|Repeated denigration|A website’s popularity`,`
1|Which fact most strongly points toward cyberstalking?|Threats or fear for personal safety are key clues.
2|A single rude comment appears once. Does that alone prove cyberstalking?|A stalking classification requires a pattern and relevant safety facts.
3|A person posts abusive statements about themselves from an anonymous account. What behavior may this be?|It may be digital self-harm.
4|Repeatedly damaging a target’s reputation online can be what kind of conduct?|It is a repeated harassment behavior.
5|A platform’s popularity alone is not enough to classify an interpersonal offense.|Classification depends on conduct and context.
`,5],
["Easy","Intimate partner violence","November 3 · Slides 12–20",`Tension building|Abusive incident|Reconciliation|Calm|Dual-use technology`,`
1|In the cycle-of-abuse model, rising conflict and strain precede which phase?|That phase is tension building.
2|The episode involving abusive conduct is which phase?|That is the abusive incident.
3|The abuser apologizes and seeks to restore the relationship. Which phase is this?|This is reconciliation.
4|A period of relative quiet follows reconciliation. Which phase is this?|The model calls this calm.
5|A location-sharing feature can be used consensually or for surveillance.|This makes it dual-use technology.
`,5],

["Easy","Krone’s typology","Chapter 8 · November 10",`Browser|Trawler|Non-secure collector|Secure collector|Distributor`,`
1|Someone accidentally encounters abusive material and keeps it. Which Krone role is this?|This is a browser.
2|Someone actively searches open websites for material. Which role is this?|This is a trawler.
3|Someone collects material through open exchanges. Which role is this?|This is a non-secure collector.
4|Someone collects within closed, restricted groups. Which role is this?|This is a secure collector.
5|Someone primarily shares material with others. Which role is this?|This is a distributor.
`,6],
["Easy","Contact and production roles","Chapter 8 · November 10–12",`Groomer|Physical abuser|Producer|Distributor|Fantasy-driven offender`,`
1|A person builds online contact with a child for exploitation. Which role fits?|This describes a groomer.
2|A person’s primary offense is contact abuse. Which role fits?|That is a physical abuser in the typology.
3|A person records abusive material. Which role fits?|That is a producer.
4|A person’s main activity is sharing material. Which role fits?|That is a distributor.
5|An interest in fantasy without seeking physical contact is described by which term?|Fantasy-driven describes a motivation pattern, not a Krone role.
`,6],
["Easy","Child safety concepts","Chapter 8 · Online child safety",`Sextortion|Sharenting|Deceptive design|CSAM|COPINE scale`,`
1|Threatening to share intimate images to demand compliance is what?|That is sextortion.
2|An adult frequently posts details about a child online. What term fits?|That is sharenting.
3|An interface steers users toward choices they might otherwise avoid. What is this?|That is deceptive design.
4|What preferred term refers to material depicting child sexual abuse?|The course prefers CSAM.
5|The exam guide asks students to know the COPINE scale’s purpose, not every level.|Memorizing each level is not required.
`,6],
["Easy","Safety by Design","Chapter 8 · November 12 · Slide 17",`Service provider responsibility|User empowerment and autonomy|Transparency and accountability|Punishment only|Advertising reach`,`
1|A platform builds protective defaults into its service. Which principle fits?|That is service provider responsibility.
2|Giving users meaningful safety controls supports which principle?|That is user empowerment and autonomy.
3|Explaining safety decisions and making outcomes scrutinizable supports what?|That is transparency and accountability.
4|Which option is not one of the three Safety by Design principles?|Punishment alone is not one of the listed principles.
1|Safety by Design assigns responsibility to providers as well as users.|The framework includes all three principles.
`,6],

["Easy","Cybercrime and political conflict","Chapter 10 · Cyberterrorism and Conflict",`Cybercrime|Cyberwarfare|Hacktivism|Cyberterrorism|Digital piracy`,`
1|A person uses a computer to commit identity theft for money. What broad category fits?|That is cybercrime.
2|Digital operations support military espionage or sabotage. What broad label fits?|That is cyberwarfare.
3|Someone hacks a website to promote an activist cause. What label fits?|That is hacktivism.
4|Cyber activity is ideologically motivated and intended to create widespread fear. What label may fit?|That matches the course’s cyberterrorism test.
5|The lecture’s cyberterrorism test requires ideology and widespread fear.|Both parts should be checked in the scenario.
`,7],
["Easy","Digital piracy","November 24 reflection · Sessions 4–5",`Unauthorized copying|Social learning|Denial of injury|Legal distribution|Routine activity theory`,`
1|Copying and sharing copyrighted digital works without authorization is what?|That is digital piracy.
2|Peers teach each other tools and workflows for piracy. Which theory can explain this learning?|Social learning theory can explain the transmission of behavior.
3|A person says piracy causes no harm to anyone. Which neutralization is this?|That is denial of injury.
4|A copyright owner authorizes free distribution of a file. Is that piracy?|Authorized sharing is not unauthorized copying.
5|A claimed justification does not determine whether copying is lawful.|Neutralizations explain excuses, not legal status.
`,7],
["Easy","Vigilantism and doxxing","December 1 · Doxxing case discussion",`Digital vigilantism|Doxxing|Formal reporting|Platform moderation|Social proof`,`
1|Using online tools to punish a perceived wrong outside formal processes is what?|That is digital vigilantism.
2|Publishing private identifying information without consent is what?|That is doxxing.
2|A person reports suspected crime to law enforcement without exposing private information. What is this?|That is formal reporting, not necessarily vigilantism.
3|A platform removes a post under its rules. What process may this be?|That is platform moderation.
1|Doxxing can occur without every case necessarily being digital vigilantism.|Motive and purpose help classify the act.
`,7],
["Easy","Insider risk","Week 15 · Supplemental review",`Accidental disclosure|Negligent handling|Intentional misuse for profit|Intentional sabotage|External misconduct only`,`
1|An employee sends a file to the wrong recipient by mistake. Which type fits?|That can be accidental disclosure.
2|An employee ignores required safeguards and exposes data. Which type fits?|That may be negligent handling.
3|An employee uses legitimate access to sell customer data. Which type fits?|That is intentional misuse for profit.
4|An employee deliberately deletes company files to disrupt work. Which type fits?|That is intentional sabotage.
1|Insider risk can be accidental, negligent, or deliberate.|Intent and circumstances distinguish the types.
`,7],

["Easy","Child safety roles","Chapter 8 · November 10–12",`Browser|Trawler|Secure collector|Groomer|Producer`,`
1|Someone encounters material unexpectedly and keeps it. Which role is this?|A browser comes across material without actively searching for it.
2|Someone searches openly available websites for material. Which role is this?|A trawler actively searches.
3|Someone joins a closed group mainly to gain access. Which role is this?|A secure collector seeks access to a restricted group.
4|Someone develops contact with a child for exploitation. Which role is this?|That is a groomer.
5|Someone records abusive material. Which role is this?|That is a producer.
`,6],

["Easy","Cyberwarfare and cyberterrorism","Chapter 10 · Cyberterrorism and Conflict",`Cybercrime|Cyberwarfare|Hacktivism|Cyberterrorism|Not enough information`,`
2|A state military uses a network intrusion to steal another country’s plans. Which category fits?|Military espionage is a strategic cyberwarfare activity.
3|A group hacks a website to promote a political cause. Which label fits most directly?|That is hacktivism.
1|A criminal group deploys ransomware to demand payment. Which broad category fits?|This is cybercrime driven by financial gain.
4|An ideological attack is intended to cause widespread fear among civilians. Which label may fit under the lecture test?|The case may meet the cyberterrorism test.
5|A disruption occurred, but the motive and intended social effect are unknown.|More information is needed to classify it.
`,7]
];

// Hard mode uses multi-step cases and close conceptual distinctions.
const hardSets=[
["Hard","Crime and social norms","Sessions 1–2","Crime only|Deviance only|Both crime and deviance|Neither crime nor deviance|A formal sanction",`
1|A person violates a statute while their online group praises the act as a status achievement. Which two labels may both apply?|Legal classification and group norms can point in different directions.
2|A workplace norm condemns an employee’s legal but rude post, while criminal law does not prohibit it. What is the best classification?|It is deviant in that social setting but not criminal.
3|A behavior violates criminal law, but a close peer group treats it as acceptable. Which statement is most accurate?|It remains a crime even if a group approves of it.
4|A lawful act conforms to the relevant group’s expectations. Which classification fits?|Neither crime nor deviance follows from these facts.
5|Crime and deviance are overlapping categories, not synonyms.|Law defines crime; social norms shape deviance.
`,0],
["Hard","Research fields and level of analysis","Session 1",`Sociology|Criminology|Psychology|Usable security|A subculture`,`
4|A study compares whether warning placement changes users’ ability to protect accounts. Which field is most central?|The question concerns how design affects secure behavior.
2|A project combines prevalence, victim characteristics, and social responses to offending. Which discipline best fits?|That scope is criminological.
3|A study tests whether a person’s emotions predict an individual decision. Which field is most central?|That is an individual-level psychological question.
1|Researchers examine how institutions and peer groups shape behavior across a city. Which field fits?|That is sociological analysis.
5|A group uses shared rituals and language to distinguish itself from a larger culture. What concept fits?|Those features indicate a subculture.
`,0],
["Hard","Wall and cybercrime classification","Session 2 · Slide 11",`Cyber-trespass|Cyber-deception|Cyber-porn or obscenity|Cyber-violence|More than one category may apply`,`
1|An intruder steals login data after entering a protected network without permission. Which Wall category best captures the access act?|Crossing a protected boundary is cyber-trespass.
2|A fake support message tricks users into sending credentials. Which category best captures the method?|The core tactic is deception.
4|A campaign uses threats to intimidate targets while posting private information. Which category may apply?|Threats and harmful interpersonal conduct can fall under cyber-violence.
3|A case centers on distribution of prohibited explicit material. Which Wall category is relevant?|Wall includes cyber-porn or obscenity.
5|A case includes unauthorized access, deception, and threats. How should it be classified?|Different frameworks can capture distinct conduct within one case.
`,0],
["Hard","Technology’s role in an offense","Session 2 · Slides 11–12",`Cyber-dependent|Cyber-enabled|Both by definition|Neither|The facts do not establish the role`,`
1|Malware is used to encrypt a hospital network; the offense requires computer systems as its means and target. Which label fits?|The offense depends on computing technology.
2|A traditional extortion threat is delivered online to reach victims internationally. Which label fits?|Technology expands a traditional offense.
1|An attack exploits a software flaw that could not exist without the system. How is it classified?|The computer is essential to this cyber-dependent offense.
2|A fraud used to require in-person contact, but social media scales it to many victims. Which label fits?|This is an expanded traditional offense.
5|A report says “online crime” but gives no details about whether technology was necessary or only helpful. What can be concluded?|The description alone is insufficient to distinguish the categories.
`,0],
["Hard","Evaluating a theory","Session 4 · Slides 3–4",`Logical consistency|Scope|Parsimony|Testability|Empirical validity`,`
2|A theory explains one small online group but claims it applies to all offenders. Which criterion raises the clearest concern?|Scope concerns the range a theory can explain.
3|A theory adds many assumptions without improving its explanation. Which criterion is weakened?|Parsimony favors fewer unnecessary assumptions.
4|A claim cannot be contradicted by any possible observation. What criterion is missing?|Testability requires evidence that could show a theory wrong.
5|Many studies fail to support a theory’s predictions. Which criterion is at issue?|Empirical validity concerns support from research.
1|A theory’s assumptions contradict its conclusion. Which criterion fails?|Its parts do not fit together logically.
`,0],

["Hard","Merton’s adaptations in cases","Session 3 · Slide 5",`Conformity|Innovation|Ritualism|Retreatism|Rebellion`,`
2|An actor accepts wealth as the goal but uses fraud instead of approved work. Which response fits?|Innovation keeps the goal while rejecting legitimate means.
5|A group rejects conventional status and proposes a different social order. Which adaptation fits?|Rebellion replaces goals and means.
3|An employee follows every organizational procedure but no longer seeks promotion or success. Which adaptation fits?|Ritualism retains approved means but lowers the goal.
4|A person abandons both conventional success and accepted methods, withdrawing from them. Which adaptation fits?|Retreatism rejects both without replacing them.
1|A person pursues a conventional goal using conventional means despite obstacles.|That is conformity.
`,1],
["Hard","Agnew’s general strain theory","Chapter 13 · Agnew",`Blocked goal|Loss of a positive stimulus|Presentation of a negative stimulus|Vicarious strain|Anticipated strain`,`
1|A student is repeatedly prevented from reaching a valued academic goal and responds with anger. Which source of strain is present?|The valued goal is blocked.
2|A person loses a close relationship and experiences distress. Which source fits?|The loss of something valued is a strain source.
3|A target is subjected to persistent harassment. Which source fits?|An unwanted condition has been introduced.
4|Someone is distressed by the unfair treatment of a sibling. Which descriptor fits?|The strain concerns what happened to another person.
5|A person fears a likely future eviction and experiences distress now.|This is anticipated strain.
`,1],
["Hard","Personality and crime explanations","Session 3 · Slides 10–11",`OCEAN|PEN|General strain theory|Self-control theory|Routine activity theory`,`
1|A study measures openness, conscientiousness, extraversion, agreeableness, and neuroticism. Which model is used?|Those are the Big Five OCEAN traits.
2|A study uses psychoticism, extraversion, and neuroticism. Which model is used?|Those are Eysenck’s PEN dimensions.
3|A case focuses on blocked goals and negative emotions after loss. Which theory best fits?|That is general strain theory.
4|A case focuses on impulsive choices and preference for immediate rewards. Which theory fits?|That is self-control theory.
5|Personality scores alone do not establish that an individual will offend.|Theories describe patterns, not certainty about one case.
`,1],
["Hard","Choosing among theories","Chapter 13 · Theories of cybercrime",`Merton’s strain theory|General strain theory|Social learning theory|Self-control theory|Routine activity theory`,`
1|A researcher explains fraud by unequal access to culturally valued economic success at a societal level. Which theory fits?|Merton analyzes structural strain between goals and legitimate means.
2|A person experiences repeated losses, anger, and pressure to cope through offending. Which theory is most relevant?|Agnew focuses on individual strains and emotions.
3|A newcomer learns tactics and favorable definitions from a group chat. Which theory fits?|Social learning addresses peer learning and definitions.
4|An explanation emphasizes impulsivity and short-term rewards. Which theory fits?|That is the focus of self-control theory.
5|A study asks whether a suitable target lacks guardianship when an offender is present.|Routine activity theory focuses on opportunity.
`,1],

["Hard","Akers’ mechanisms in scenarios","Session 5 · Slides 14–16",`Differential association|Definitions|Imitation|Differential reinforcement|Anticipated strain`,`
1|A new member spends time with peers who share instructions and approve of fraud. Which mechanism is most directly shown?|Association is contact with people who model or support behavior.
2|The peers describe credential theft as acceptable because companies are wealthy. Which mechanism fits?|These are favorable definitions of the conduct.
3|The newcomer copies a peer’s method after watching it used. Which mechanism fits?|That is imitation.
4|The group praises successful theft, increasing the chance it will recur. Which mechanism fits?|The behavior is differentially reinforced.
5|A person feels distress about a feared future consequence. Which option is not an Akers mechanism?|That describes anticipated strain.
`,2],
["Hard","Bandura and learning","Session 5 · Bandura and Bobo doll reading",`Observational learning|Direct reinforcement|Vicarious reinforcement|Self-efficacy|Outcome expectation`,`
1|A student learns a technique by watching a demonstration but has not tried it. Which process occurred?|Observational learning can occur before performance.
2|An action is repeated because the actor personally received a reward for it. What is this?|That is direct reinforcement.
3|A person copies a model after seeing the model rewarded. Which process fits?|That is vicarious reinforcement.
4|A person believes they can successfully perform a behavior. What concept is this?|Self-efficacy concerns confidence in one’s capability.
5|A person expects a particular result if they act. What concept is this?|Outcome expectation concerns anticipated consequences.
`,2],
["Hard","Neutralization in context","Session 4 · Slide 8",`Denial of responsibility|Denial of injury|Denial of the victim|Condemnation of the condemners|Appeal to higher loyalties`,`
1|“The group leader ordered me to do it.” Which neutralization is most direct?|This shifts responsibility to an authority.
2|“The leaked files were public anyway, so nobody was harmed.” Which is this?|The person minimizes injury.
3|“They deserved to have their account exposed.” Which is this?|That denies the victim’s legitimacy.
4|“The instructor punishing me cheats too.” Which is this?|The speaker condemns the condemner.
5|“I broke the rule to protect my online community.” Which is this?|The person prioritizes loyalty to a group.
`,2],
["Hard","Moral disengagement in cases","Session 5 · Bandura",`Euphemistic labeling|Advantageous comparison|Displacement of responsibility|Diffusion of responsibility|Moral justification`,`
1|An attacker calls doxxing “sharing a public safety alert” to soften the conduct. Which process fits?|Euphemistic labeling changes how the action is described.
2|An actor says their harassment was minor compared with a more severe attack. Which process fits?|Advantageous comparison minimizes conduct against a worse act.
3|An employee says a supervisor’s order makes the supervisor responsible. Which process fits?|Responsibility is displaced to the authority.
4|Several members say that everyone approved the attack, so no one person is accountable. Which process fits?|Responsibility is diffused across the group.
5|A group claims a harmful attack was necessary to defend an important cause.|That is moral justification.
`,2],
["Hard","Subculture and learning","Chapter 13 · Theories of cybercrime",`Subcultural theory|Differential association|Neutralization|Digital drift|Deterrence theory`,`
1|A researcher studies how group status, shared slang, and codes of conduct give crime meaning to members. Which lens fits?|A subcultural approach focuses on group meanings and norms.
2|A study asks how close contacts transmit techniques and justifications. Which theory is most direct?|Differential association emphasizes learning through relationships.
3|An offender excuses conduct by claiming there was no real victim. Which concept fits?|This is a neutralization technique.
4|A youth moves between mainstream and deviant online communities and adopts justifications there. Which concept fits?|Digital drift describes movement between communities and identities.
1|A theory can overlap with social learning without being identical to it.|Group values and the learning process are related but distinct emphases.
`,2],

["Hard","Routine activity and opportunity","Session 9 · Slide 4",`Motivated offender|Suitable target|Absence of a capable guardian|Certainty of punishment|General strain`,`
3|A valuable account is exposed to a willing offender while no protective controls are active. Which routine activity element is absent?|The missing capable guardian creates the opportunity.
2|A stolen credential is valuable and easy to use. Which element does it represent?|It is a suitable target.
1|A person is willing to exploit an available weakness. Which element is this?|That is a motivated offender.
4|An offender thinks police will likely detect the act. Which different theory concept is this?|That is certainty within deterrence.
1|Routine activity theory explains the opportunity pattern, not the offender’s motive.|The theory focuses on the convergence of elements.
`,3],
["Hard","Situational prevention in cases","Sessions 7 and 9",`Increase effort|Increase risks|Reduce rewards|Reduce provocations|Remove excuses`,`
1|A service adds multi-step verification so account takeover takes more work. Which technique fits?|The intervention increases effort.
2|A system logs access and alerts staff, making detection more likely. Which technique fits?|That increases perceived risk.
3|A platform blocks resale of stolen gift cards. Which technique fits?|This reduces the reward.
4|A moderation design slows heated exchanges before they escalate. Which technique fits?|That reduces provocations.
5|A service clearly states acceptable behavior and consequences.|Clear rules remove excuses.
`,3],
["Hard","Deterrence distinctions","Session 10 · Slides 4–6",`Certainty|Celerity|Severity|General deterrence|Specific deterrence`,`
1|A policy increases the probability that unauthorized access will be detected. Which factor changes?|This increases certainty.
2|A sanction is applied immediately after a violation. Which factor changes?|This increases celerity.
3|A penalty is made more severe, but detection remains unlikely. Which factor changes?|Severity increases, while certainty does not.
4|A public enforcement case discourages other potential offenders. Which type is this?|It is general deterrence.
5|A prior offender refrains because they personally experienced a sanction.|That is specific deterrence.
`,3],
["Hard","Comparing crime data","Session 10 · Slides 11–17",`NIBRS|NCVS|IC3|Offender self-report|No single source gives a complete count`,`
1|A researcher needs agency-reported incident details, not survey responses. Which source fits?|NIBRS uses participating law-enforcement incident reports.
2|A researcher needs estimates that include unreported victimizations. Which source fits?|NCVS surveys victims about incidents, including unreported ones.
3|A victim reports an online investment scam to a federal complaint center. Which source fits?|IC3 collects internet-crime complaints.
4|A survey asks people to disclose their own offending. What is this?|That is an offender self-report survey.
1|A decline in IC3 complaints alone does not prove internet crime declined.|Complaint reporting and total crime are not identical measures.
`,3],
["Hard","Bias and measurement error","Session 10 · Crime measurement",`Dark figure of crime|Recall error|Selection bias|Double counting|Classification inconsistency`,`
1|Many victims never report incidents, causing official records to miss offenses. What is this gap?|That contributes to the dark figure of crime.
2|A survey respondent forgets the timing of victimization. Which error is this?|That is recall error.
3|A voluntary survey mostly attracts people with a strong interest in the topic. Which problem may result?|That is selection bias.
4|The same event appears in two records and is added twice to a total. What is this?|That is double counting.
5|Two agencies apply different labels to similar cases, undermining comparison.|That is classification inconsistency.
`,3],

["Hard","Hacking, legality, and motive","Chapter 3 · Hacking",`Authorization and conduct|Technical skill alone|Actor nationality|The target’s importance|The tool’s price`,`
1|A penetration tester has written approval and stays within scope. What matters most to distinguish this from an offense?|Authorization and actual conduct determine whether the activity is permitted.
2|An attacker uses a commercially available scanner without permission. Does common availability make the scan authorized?|Tool availability does not replace owner permission.
3|A person writes code for defensive and criminal customers. What does that show?|A technical skill can serve different purposes.
4|A sophisticated attack targets a government system. Does that alone prove nation-state sponsorship?|Target and sophistication alone do not establish affiliation.
5|A hacker label alone does not tell whether an act was legal or harmful.|Evaluate behavior, permission, and intent.
`,4],
["Hard","Vulnerabilities and social engineering","Chapter 3 · Hacking",`Vulnerability|Exploit|Social engineering|Shoulder surfing|Red-team authorization`,`
1|A server accepts weak passwords that can be guessed. What is the weakness called?|That is a vulnerability.
2|A script takes advantage of the weak password handling. What is the script’s role?|It is an exploit.
3|A caller pretends to be IT support and asks for a one-time code. What method is this?|That is social engineering.
4|A person watches a user type their password in a coffee shop. What method is this?|That is shoulder surfing.
5|A contracted red team tests only systems named in a written scope.|Authorization applies within the agreed scope.
`,4],
["Hard","Actors and hacker community","Chapter 3 · Hacking",`Newcomer|Coder|Old guard hacker|Internal|Professional criminal`,`
1|A novice runs tools without understanding their operation. Which Rogers role is closest?|That is the newcomer.
2|A person writes custom software to solve a technical challenge. Which role is closest?|That is the coder role.
3|An experienced actor values intellectual exploration more than profit. Which role is closest?|That is an old guard hacker.
4|A worker with legitimate access intentionally misuses it. Which role is closest?|That actor is internal.
5|An actor organizes intrusions mainly for financial gain. Which role is closest?|That matches the professional criminal role.
`,4],
["Hard","Fraud classification","Scammers and Types of Scams · Slides 6–16",`Investment fraud|Employment fraud|Relationship or trust fraud|Products and services fraud|Phantom debt collection`,`
1|A target meets an online adviser, builds trust over months, and is directed to a fake trading site. What combination best fits?|The relationship builds trust for investment fraud.
2|A supposed recruiter requests a fee, then disappears without offering work. Which type fits?|That is employment fraud.
3|A seller takes payment for a phone that was never intended to ship. Which type fits?|That is products and services fraud.
4|A fake collector pressures a person to pay a nonexistent balance. Which type fits?|That is phantom debt collection.
1|Fraudsters may exploit trust even when the initial contact appears ordinary.|The deception can develop gradually.
`,4],
["Hard","Scam tactics and pig butchering","Online Fraud · Slides 9–20",`Reciprocity|Scarcity|Authority|Commitment and consistency|Social proof`,`
1|A scammer gives small gifts, then asks the target to invest to return the favor. Which tactic is central?|The favor creates reciprocity pressure.
2|A fake adviser says a withdrawal window closes tonight. Which tactic is central?|The claim uses scarcity and urgency.
3|A scammer cites a fabricated financial credential. Which tactic is central?|The tactic invokes authority.
4|After an initial small deposit, a target invests more to stay consistent with earlier choices. Which tactic fits?|The scam uses commitment and consistency.
5|A fake dashboard shows many investors making profits. Which tactic fits?|It creates apparent social proof.
`,4],

["Hard","Cyberbullying, harassment, stalking","Chapter 9 · Course definitions",`Cyberbullying|Cyberharassment|Cyberstalking|Digital self-harm|The label cannot be decided from the platform alone`,`
1|A 16-year-old repeatedly humiliates another minor online and uses a power advantage. Which course label best fits?|The facts fit the course definition of cyberbullying.
2|An adult sends one unwanted threatening message to another adult. Which broad term may fit?|Cyberharassment can occur once and involves adults.
3|A person repeatedly threatens a target and tracks their location, causing fear for safety. Which label is most relevant?|The pattern and fear point toward cyberstalking.
4|A teen anonymously posts harmful content about themselves. Which label fits?|That can be digital self-harm.
5|A case uses a social network, but gives no facts about conduct, participants, repetition, or fear.|The platform alone is not enough to classify the behavior.
`,5],
["Hard","Cyberbullying tactic taxonomy","November 3 · Slides 3–10",`Flaming|Denigration|Impersonation|Outing|Trickery`,`
1|A group chat fills with hostile, public arguments aimed at one person. Which tactic is clearest?|That is flaming.
2|An altered photo and false rumor are posted to damage someone’s reputation. Which tactic fits?|That is denigration.
3|A person uses a classmate’s account to post embarrassing messages. Which tactic fits?|That is impersonation.
4|A target’s private messages are shared to embarrass them. Which tactic fits?|That is outing.
5|Someone tricks a peer into sending a private photo and then distributes it.|That is trickery.
`,5],
["Hard","Patterns and impacts","October 29 · Cyberbullying",`Persistence|Power imbalance|Anonymity|Underreporting|Cyber-dependent crime`,`
1|A victim faces attacks at school and later sees the same posts resurfacing at home. Which feature intensifies exposure?|Persistence can make the harm follow the target.
2|A group coordinates attacks while a target cannot defend themselves. Which concept may be present?|The group creates a power imbalance.
3|A fake account hides the perpetrator’s identity. Which feature is this?|That is anonymity.
4|Victims fear losing phone access if they report, so avoid telling adults. What data effect follows?|This creates underreporting.
1|Cyberbullying is often enabled by digital tools but is not necessarily cyber-dependent.|Similar interpersonal behavior can exist offline.
`,5],
["Hard","Cyberstalking and classification","Chapter 9 · Course definitions",`Repeated threats and fear|One insulting message|Audience size alone|Platform popularity|The target’s age alone`,`
1|A person sends repeated threats, monitors a target, and escalates after being blocked. Which evidence most strongly supports stalking?|Pattern, surveillance, and fear for safety are salient.
2|One rude comment is posted and removed. What can be concluded about stalking?|One comment alone does not establish a stalking pattern.
3|A post reaches a large audience but contains no threats or repeated contact. Is audience size enough for stalking?|Audience size alone does not establish stalking.
4|A social platform is popular among teenagers. Does that decide whether an incident is bullying?|Classification depends on behavior and context.
1|Victims of stalking may experience fear related to personal safety.|Fear is a key distinction from general harassment.
`,5],
["Hard","IPV and technology","November 3 · Slides 12–20",`Consensual coordination|Coercive monitoring|Financial control|Social isolation|Continued harm after separation`,`
1|Partners voluntarily share locations and can stop sharing without pressure. Which interpretation is most supported?|The facts describe consensual coordination.
2|A partner demands constant location access and threatens consequences for disabling it. Which interpretation fits?|The pattern suggests coercive monitoring.
3|A partner blocks access to shared funds to prevent leaving. Which form of control is this?|That is financial control.
4|A partner interferes with contact with friends and family. Which form is this?|That is social isolation.
5|An abusive partner continues digital tracking after the relationship ends.|Harm and surveillance can continue after separation.
`,5],

["Hard","Krone roles in a case","Chapter 8 · November 10",`Browser|Trawler|Non-secure collector|Secure collector|Distributor`,`
1|Someone encounters abuse material by chance, keeps it, and does not seek more. Which role is most specific?|Krone describes this as a browser.
2|Someone actively searches open websites rather than waiting to encounter material. Which role fits?|That is a trawler.
3|Someone stores material obtained through open, unprotected exchanges. Which role fits?|That is a non-secure collector.
4|Someone exchanges material in a closed group primarily to gain access, not to spread it broadly. Which primary role fits?|The class clarification calls this a secure collector.
5|Someone’s main behavior is sharing material with others for access or distribution.|The sharing behavior can still legally constitute distribution.
`,6],
["Hard","Grooming and offender types","Chapter 8 · November 10–12",`Groomer|Physical abuser|Producer|Distributor|Contact-driven motivation`,`
1|An adult develops a relationship online to gain access to a child for exploitation. Which role fits?|That is grooming.
2|An offender’s primary offense is in-person contact abuse. Which role fits?|That is the physical-abuser category.
3|A person records abuse. Which role fits?|That is a producer.
4|A person’s main activity is sharing material. Which role fits?|That is a distributor.
5|An offender seeks a full relationship and eventual contact with a child. Which motivation pattern may fit?|That is contact-driven; it is not itself a Krone role.
`,6],
["Hard","Child exploitation terms","Chapter 8 · Online child safety",`CSAM|CSAI|Sextortion|Sharenting|Deceptive design`,`
1|A student needs the preferred general term for abusive material depicting children. Which term should they use?|The course guide favors CSAM.
2|A question uses the course’s term for child sexual abuse imagery. Which acronym is used?|The slides refer to CSAI.
3|An offender threatens to release an image unless the target complies. What harm is this?|That is sextortion.
4|A caregiver posts extensive information about a child without considering long-term exposure. What is this?|That is sharenting.
5|A platform manipulates users into a risky choice through its interface.|That is deceptive design.
`,6],
["Hard","Safety design and detection","Chapter 8 · November 12",`Service provider responsibility|User empowerment and autonomy|Transparency and accountability|False positive|Hash matching`,`
1|A platform changes defaults to reduce unsolicited contact with minors. Which principle is reflected?|This demonstrates provider responsibility.
2|A service gives teenagers understandable controls over who can contact them. Which principle fits?|This supports user empowerment and autonomy.
3|A platform publishes how it handles reports and audits safety outcomes. Which principle fits?|This reflects transparency and accountability.
4|A classifier flags benign text as grooming. What detection limitation occurred?|That is a false positive.
5|A system compares files to known abusive-material fingerprints.|That is hash matching for known material.
`,6],

["Hard","Political cyber activity","Chapter 10 · Cyberterrorism and Conflict",`Cybercrime|Cyberwarfare|Hacktivism|Cyberterrorism|More evidence is needed`,`
1|A politically motivated website defacement seeks publicity but creates no widespread fear. Which label is clearest?|Hacktivism best describes advocacy through hacking.
2|A state military conducts digital espionage for strategic advantage. Which label best fits?|That is cyberwarfare.
3|A criminal crew encrypts data to demand payment. Which label fits?|That is financially motivated cybercrime.
4|An ideological operation targets civilian systems to cause widespread fear. Which label may fit under the course test?|Both ideology and widespread fear are present.
5|A disruptive intrusion occurs, but motive and social effect are unknown.|More facts are required before calling it cyberterrorism.
`,7],
["Hard","Digital piracy and neutralization","November 24 reflection · Sessions 4–5",`Unauthorized distribution|Denial of injury|Denial of responsibility|Social learning|Legal permission`,`
1|A user uploads a copyrighted movie without permission. What is the key issue?|The distribution lacks authorization.
2|“The studio is rich, so my copy harmed nobody.” Which neutralization is this?|That is denial of injury.
3|“The site made the file available; I had no choice.” Which neutralization is this?|That is denial of responsibility.
4|Friends exchange links and reinforce each other’s piracy routines. Which theory may explain the learning?|Social learning can account for peer transmission and reinforcement.
5|A copyright holder grants a license for redistribution.|Permission changes the legal context.
`,7],
["Hard","Doxxing and vigilantism","December 1 · Doxxing case discussion",`Doxxing|Digital vigilantism|Formal reporting|Platform moderation|Motive and conduct must be examined`,`
1|A user posts a target’s home address after accusing them of wrongdoing. Which act is present?|Publishing private identifying information is doxxing.
2|The poster claims the exposure is punishment outside legal process. What broader concept may apply?|That may also be digital vigilantism.
3|A person sends evidence privately to law enforcement. Which response is this?|That is formal reporting.
4|A service removes the address post under site rules. Which action is this?|That is platform moderation.
5|Doxxing can be part of vigilantism, but the labels are not interchangeable.|Assess both the disclosure and punitive purpose.
`,7],
["Hard","Insider behavior and intent","Week 15 · Supplemental review",`Accidental disclosure|Negligent handling|Intentional misuse for profit|Intentional sabotage|The outcome alone is insufficient`,`
1|A worker sends sensitive data to the wrong person while following required checks but mistypes an address. What is most supported?|The facts suggest an accident.
2|An employee repeatedly ignores required safeguards despite training. What may this indicate?|This may be negligent handling.
3|A worker sells files using valid access credentials. What is this?|That is intentional misuse for profit.
4|An administrator deliberately deletes backups to interrupt operations. What is this?|That is intentional sabotage.
5|A breach happens, but investigators have no evidence about decisions or intent.|The outcome alone cannot distinguish accident, negligence, or sabotage.
`,7],

["Hard","Theory comparison and evidence","Chapter 13 · Theories of cybercrime",`Neutralization|Moral disengagement|Digital drift|Space transition theory|Empirical validity`,`
1|An offender says no one was hurt, minimizing the consequences of an act. Which concept fits most directly?|That is a neutralization, specifically denial of injury.
2|A person reframes harmful conduct to avoid self-condemnation, such as using a euphemism. Which framework fits?|That is moral disengagement.
3|A youth is drawn to online content and then joins groups that normalize offending. Which theory adaptation fits?|Digital drift distinguishes affinity from affiliation.
4|A theory proposes anonymity and identity flexibility may change conduct online, but evidence is limited. Which theory is this?|That describes space transition theory.
5|A theory’s predictions receive weak support across studies. Which evaluation criterion is most directly questioned?|That is empirical validity.
`,1],
["Hard","Child safety detection and design","Chapter 8 · November 12",`Known-material hash matching|Classifier for new material|Protective defaults|False positive|COPINE level memorization`,`
1|A platform compares a file against fingerprints for previously identified abusive material. What method is used?|That is hash matching for known material.
2|A model flags a new image or grooming pattern based on learned features. What method is this?|That is classifier-based detection.
3|A service limits unsolicited messages to teen accounts before the user changes settings. What design measure is this?|A protective default is a safer-by-design measure.
4|A benign message is flagged as grooming and sent for review. What risk has occurred?|That is a false positive.
5|Which exam preparation detail is not required by the course guide?|It says to know COPINE’s purpose, not memorize every scale level.
`,6],
["Hard","Cyberwarfare and cyberterrorism","Chapter 10 · Cyberterrorism and Conflict",`Military strategic objective|Social or political ideology and widespread fear|Activist cause|Financial gain|Not enough context`,`
1|A state unit steals military plans without trying to frighten the wider public. Which aim is most evident?|That is strategic cyberwarfare through espionage.
2|A digital attack is driven by ideology and seeks to create widespread fear among civilians. Which test does it meet?|It meets both parts of the course’s cyberterrorism test.
3|A group defaces a government website to protest a policy. Which motive is most evident?|That is hacktivism, absent evidence of the terrorism test.
4|A criminal locks business files and demands payment for personal profit. Which motive is most evident?|That is financially motivated cybercrime.
5|A disruptive attack is known, but its sponsor, ideology, and intended effect are unclear.|Those facts are insufficient to classify it as cyberterrorism.
`,7]
];
for(const [difficulty,title,source,pool,rows,topic] of tierSets)set(title,source,pool,rows,difficulty,topic);
for(const [difficulty,title,source,pool,rows,topic] of hardSets)set(title,source,pool,rows,difficulty,topic);
