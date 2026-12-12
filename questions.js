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
