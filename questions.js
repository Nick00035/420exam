// Each set has a choice pool, four keyed applications and one true/false item.
// The first number is the one-based answer in the pool, or 1 true / 0 false.
const topics=['Foundations','Crime theories','Social learning','Prevention & data','Hacking & fraud','Online abuse','Child safety','Conflict & piracy']
const bank=[]
function set(title,source,pool,rows){
 const choices=pool.split('|')
 rows.trim().split('\n').forEach((row,i)=>{
 const [key,q,why]=row.split('|')
 const options=i===4?['True','False']:choices.slice()
 const answer=options[i===4?1-key:key-1]
 let seed=(bank.length+1)*17231
 if(i!==4)for(let j=4;j>0;j--){seed=seed*16807%2147483647;let k=seed%(j+1);[options[j],options[k]]=[options[k],options[j]]}
 bank.push({id:bank.length,topic:Math.floor(bank.length/25),title,source,q,why,options,answer})
 })
}
set('Crime and norms','Sessions 1–2','Crime only|Deviance only|Both crime and deviance|Neither crime nor deviance|A formal sanction',`
2|A film forum has a strict no-spoilers norm. A member posts the ending on opening night. No law prohibits the post. How would you classify it?|The member broke a social norm without breaking a criminal law.
3|A group condemns identity theft, and local criminal law prohibits it. Which label fits a member who steals an identity?|Both the group norm and the criminal law prohibit the act.
1|A forum celebrates an act that criminal law prohibits. Considering only this forum’s norms and the law, how does the act fit?|A crime can conform to a particular group’s expectations.
4|Students share an openly licensed reading as permitted by the license, criminal law and their class norms. Which category fits?|Neither standard has been violated.
1|A legal act can still be sociologically deviant.|Violating a social norm is sufficient for deviance.
`)
set('Fields of study','Session 1','Sociology|Criminology|Psychology|Usable security|A subculture',`
4|Researchers compare two privacy menus to see which one helps people choose their intended settings. Which field most directly fits?|Usable security examines how design affects security decisions.
2|Which field centers on patterns of offending, victimization and society’s response to crime?|Criminology focuses specifically on crime and reactions to it.
1|A study examines how class, institutions and social groups shape everyday norms, with no particular focus on offending. Which discipline fits best?|Sociology studies social structures, groups and relationships.
5|A forum develops its own jargon, rituals and rules for earning status. What has emerged inside the wider culture?|A subculture has distinctive shared meanings and practices.
1|Psychology can help explain how an individual’s impulsivity affects a decision.|Individual thought and behavior are central to psychology.
`)
set('Wall’s typology','Session 2 · Slide 11','Cyber-trespass|Cyber-deception or theft|Cyber-porn or obscenity|Cyber-violence|None of these four',`
2|A fake rental listing persuades a tenant to pay a deposit for an apartment that does not exist. Which Wall category best describes the central harm?|The offender obtains money through deception.
1|Someone crosses a protected system boundary without authorization. Nothing is taken and no threats are made. Which category fits most directly?|Crossing the boundary is the defining act of trespass.
4|A campaign distributes threatening messages to intimidate a classmate. Where does Wall place online harassment?|Wall includes harmful or threatening communications in cyber-violence.
3|Which category groups offenses defined by prohibited sexually explicit content in Wall’s framework?|Wall groups content of this kind under obscenity.
1|An online fraud can cause emotional distress while remaining cyber-deception under Wall.|Financial fraud falls under deception even when the loss causes distress.
`)
set('Technology’s role','Session 2 · Slides 11–12','Cyber-dependent|Cyber-enabled|Both by definition|Neither|Insufficient information',`
2|A con artist moves a traditional charity scam from street corners to social media. How has technology changed the offense?|The fraud already existed. Online distribution increases its reach.
1|A deliberate disruption targets the operation of an online service through computers. Which category requires the technology as both means and target?|The offense depends on the computing system itself.
5|A report says only that a laptop was found near a crime scene. How should the underlying offense be classified by technology’s role?|Possession of a device tells us nothing about its role in the crime.
4|A person steals a paper notebook from a desk without using any technology. Which cybercrime category fits?|The scenario describes a traditional theft without a digital component.
1|One online scam can be cyber-enabled under one framework and cyber-deception under Wall’s framework.|The frameworks classify different aspects of the same act.
`)
set('Evaluating theory','Session 4 · Slides 3–4','Logical consistency|Scope|Parsimony|Testability|Empirical validity',`
4|A theorist interprets every possible result as proof. Which criterion is most directly violated?|A testable explanation must allow some evidence to count against it.
5|A theory makes a clear prediction, but repeated studies contradict it. Which criterion is weakest?|The theory can be tested, but the results undermine its empirical support.
3|Two theories predict equally well across the same groups. One needs six extra assumptions. Which criterion favors the simpler theory?|Parsimony favors the explanation with fewer unnecessary assumptions.
2|A model explains teenage offending but has never been applied to adults. Which criterion asks how far its claims extend?|Scope concerns the behaviors and populations a theory covers.
0|A logically consistent theory automatically satisfies the separate criterion of practical usefulness.|A coherent theory may still offer little guidance for real decisions.
`)
set('Merton’s adaptations','Session 3 · Slide 5','Conformity|Innovation|Ritualism|Retreatism|Rebellion',`
2|A student wants the same degree as classmates but pays someone to complete all the coursework. Which adaptation fits?|The student accepts the goal and substitutes disapproved means.
3|An employee abandons ambitions for promotion but continues following every approved procedure. Which adaptation fits?|Ritualism retains the routine while scaling back the success goal.
5|A collective rejects conventional success and its approved pathways, then creates a new status system with its own rules. Which adaptation fits?|Replacement of both goals and means separates rebellion from retreatism.
4|A person rejects the usual markers of success and the approved paths to reach them, withdrawing without proposing alternatives. Which adaptation fits?|Retreatism involves rejecting both and withdrawing.
1|Working toward a conventional goal through approved means illustrates conformity.|Conformity accepts both elements.
`)
set('Sources of strain','Chapter 13 · Agnew','Blocked goal|Loss of a positive stimulus|Presentation of a negative stimulus|Imitation|Differential reinforcement',`
2|A student already holds a scholarship. It is revoked unexpectedly. What is the immediate source of strain?|A valued resource the student possessed was removed.
1|A candidate never receives a long-sought internship despite meeting every qualification. Which strain is most direct?|The desired outcome was never reached.
3|Peers begin sending a student hostile messages every day. What has changed in Agnew’s terms?|An unwanted experience has been introduced.
4|After a setback, a student copies a friend’s response. Which process explains the copying itself?|Imitation explains how the response was learned. Strain explains the pressure.
0|Agnew predicts that everyone experiencing serious strain will offend.|Coping resources and social controls influence the response.
`)
set('How strain is experienced','Session 3 · Slides 7–9','Objective strain|Subjective strain|Vicarious strain|Anticipated strain|Structural strain in Merton’s model',`
3|A student is upset after watching a close friend endure harassment. Which term emphasizes who experienced the original harm?|Vicarious strain arises through someone else’s experience.
4|A worker worries that next month’s layoffs will cost them their job. Which term captures the timing?|The feared event lies in the future.
2|Two students receive identical feedback. Only one finds it devastating. Which concept explains the difference in their appraisals?|Subjective strain depends on how the person experiences the event.
1|Researchers ask whether most members of a group would dislike a particular condition. What are they assessing?|Objective strain uses the group’s typical judgment.
1|Merton’s original account asks why unequal access to approved means can produce different rates of deviance across societies.|His explanation centers on social structure and cultural goals.
`)
set('Personality','Session 3 · Slides 10–11','Openness|Conscientiousness|Extraversion|Agreeableness|Neuroticism',`
2|A team member follows through on commitments and plans work carefully. Which Big Five trait is most directly reflected?|Organization and dependability point to conscientiousness.
5|Which Big Five trait also appears in PEN and concerns anxiety and emotional reactivity?|Neuroticism appears in both frameworks.
1|Someone seeks unfamiliar ideas and enjoys unconventional approaches. Which OCEAN dimension fits best?|Openness concerns curiosity and receptiveness to new experiences.
4|A researcher measures cooperation and willingness to compromise. Which dimension is being measured?|Agreeableness concerns interpersonal cooperation.
1|PEN and the Big Five both include extraversion and neuroticism.|PEN includes psychoticism. The Big Five do not.
`)
set('Choosing an explanation','Chapter 13 · Theories of cybercrime','Low self-control|General strain|Merton’s structural strain|Social learning|Routine activity',`
1|A user posts an angry reply for instant satisfaction without considering tomorrow’s consequences. Which explanation best captures the time preference?|Immediate gratification and limited concern for consequences fit low self-control.
2|A blocked opportunity produces anger, and a person turns to offending as a way to cope. Which explanation centers on that sequence?|Agnew connects strain to emotion and coping.
3|A researcher compares societies with similar wealth goals but different access to legitimate opportunities. Which explanation matches the level of analysis?|The unit of interest is the structure of society.
4|New members adopt a peer group’s favorable attitudes toward piracy and earn praise for participating. Which theory explains both clues?|Peers supply definitions and rewards.
0|A complex offense requiring months of disciplined planning is the clearest illustration of impulsive gratification.|A simple act with an immediate payoff better illustrates that mechanism.
`)
set('Akers’ social learning theory','Session 5 · Slides 14–16','Differential association|Definitions|Imitation|Differential reinforcement|Anticipated strain',`
1|A student spends most evenings with close friends who approve of exam cheating. Which concept describes the social setting for learning?|Close peer relationships supply the context for learning.
2|A member believes that copying expensive software is acceptable whenever the publisher is wealthy. What does this belief represent?|Definitions are attitudes about the acceptability of conduct.
3|A newcomer watches a senior member mock someone and repeats the same behavior on the next thread. Which process explains the copying?|Modeling an observed action is imitation.
4|A student receives approval for one post and criticism for another. Future posts reflect the balance of those reactions. Which process fits?|Consequences change how likely the behavior is to recur.
1|Akers allows anticipated peer rewards to shape behavior before they are received.|Expected rewards and punishments can also guide behavior.
`)
set('Observation and consequences','Session 5 · Bandura and the Bobo doll reading','Direct reinforcement|Vicarious reinforcement|Imitation|Self-efficacy|Outcome expectation',`
2|A viewer sees someone else earn applause for a prank. Which kind of reinforcement does the viewer observe?|The consequence happens to a model rather than the observer.
1|You receive encouraging feedback on your own report and begin reporting more often. What did you experience?|The feedback was a consequence of your own behavior.
4|A witness believes they have the ability to complete a reporting form. Which belief is this?|Self-efficacy concerns confidence in performing an action.
5|A witness believes submitting a report will result in effective moderation. What does the belief concern?|The expected result differs from confidence in carrying out the action.
1|A child reproducing a demonstrated action without first being personally rewarded is consistent with observational learning.|A model can supply a behavior before any direct reward occurs.
`)
set('Neutralization','Session 4 · Slide 8','Denial of responsibility|Denial of injury|Denial of the victim|Condemnation of the condemners|Appeal to higher loyalties',`
2|“I would never have paid for the album, so the artist lost nothing.” Which justification is being used?|The speaker denies that the action caused a loss.
3|“The account owner deserved it for treating us that way.” Which justification fits?|The speaker denies the target’s claim to protection.
4|“The administrators who punished me break their own rules every day.” What is the speaker doing?|Attention shifts to the alleged hypocrisy of the critics.
5|“I broke the rules because protecting my teammates mattered more.” Which justification fits?|Loyalty to a group is placed above the ordinary rule.
1|“I had no choice” is an example of denial of responsibility.|The speaker attributes the act to forces outside their control.
`)
set('Moral disengagement','Session 5 · Bandura','Euphemistic labeling|Advantageous comparison|Displacement of responsibility|Diffusion of responsibility|Moral justification',`
1|A member describes sustained harassment as “a little banter.” Which mechanism changes the language used for the act?|The softer wording makes harmful conduct sound ordinary.
2|“At least we only insulted them. Other groups have done far worse.” Which mechanism is most direct?|The speaker minimizes an act by comparing it with a worse one.
3|“My supervisor gave the order, so the decision was entirely theirs.” Which mechanism transfers agency up a hierarchy?|Displacement shifts responsibility to an authority figure.
4|“There were hundreds of participants. No single person was really responsible.” Which mechanism fits?|Diffusion divides responsibility across participants.
0|Calling a harmful act a noble duty is an example of advantageous comparison even if no other act is mentioned.|A worthy purpose suggests moral justification. Comparison needs a contrasting act.
`)
set('Comparing frameworks','Sessions 4–5 · Application','Denial of responsibility|Displacement of responsibility|Denial of injury|Differential association|Imitation',`
1|Under Sykes and Matza, how would you classify “My boss ordered it, so I had no choice”?|Within neutralization theory the person denies control over the act.
2|Under Bandura, which term fits an employee locating all responsibility in a manager who gave an order?|Bandura calls the transfer to an authority displacement.
4|In Sutherland’s approach, which concept highlights learning criminal rationalizations through close interaction?|Differential association emphasizes intimate social contacts.
5|A student reproduces a gesture from a demonstration. Which concept describes the reproduced behavior, independent of any reward?|The action matches an observed model.
0|Neutralization requires abandoning conventional values permanently.|The theory explains how people can drift into misconduct while retaining conventional beliefs.
`)
set('Routine activity theory','Session 9 · Slide 4','Motivated offender|Suitable target|Absence of a capable guardian|Specific deterrence|General deterrence',`
3|A marketplace still has the same buyers and willing fraudsters, but no one reviews complaints overnight. Which condition changed?|Effective oversight is absent during the overnight period.
2|A platform suddenly displays high-value collectibles to prospective thieves. Which element describes the newly attractive items?|The items have become more visible and desirable targets.
1|A case describes a willing offender, a valuable item and no supervision. Which element captures willingness?|Motivation belongs to the person prepared to offend.
4|A sanctioned seller refrains from repeating the same violation because of the sanction they received. Which mechanism explains the seller’s change?|The punished person changes their own behavior.
0|Routine activity theory requires a person’s motivation alone to be sufficient for an offense.|A suitable target and lack of capable guardianship also matter.
`)
set('Situational prevention','Sessions 7 and 9','Increase effort|Increase risks|Reduce rewards|Reduce provocations|Remove excuses',`
1|A service adds an extra verification step so unauthorized changes require more work. Which strategy targets difficulty?|More work raises the effort required.
2|Moderators begin reviewing reports in real time to raise the likelihood of detection. Which strategy fits?|More oversight increases the perceived risk of being caught.
3|A platform hides popularity counts on abusive posts to take away the status payoff. Which strategy fits?|Removing the benefit reduces the reward.
4|A heated discussion triggers a brief cooling-off period designed to reduce anger. What is the intended mechanism?|The intervention addresses emotional provocation.
1|Displaying a clear rule before posting can remove the excuse that the user did not know it.|Explicit expectations reduce ambiguity about permitted conduct.
`)
set('Deterrence','Session 10 · Slides 4–6','Certainty|Celerity|Severity|General deterrence|Specific deterrence',`
2|The same penalty now arrives in a day instead of a month. The odds of being caught stay fixed. What increased?|Celerity refers to swiftness.
1|Users believe a rule violation is more likely to result in a sanction. What perception changed?|Certainty concerns the probability of consequences.
3|A one-day suspension becomes a one-month suspension. Detection rates and timing are unchanged. Which element changed?|The punishment became harsher.
4|After watching another user receive a sanction, bystanders decide against violating the rule. What type of deterrence is illustrated?|The sanction affects observers.
1|Specific deterrence focuses on the future behavior of the person sanctioned.|Specific identifies the person affected. Speed is celerity.
`)
set('Crime data sources','Session 10 · Slides 11–17','NIBRS|NCVS|IC3|Offender self-report survey|None of these sources alone',`
1|A researcher wants incident-level records submitted by participating law enforcement agencies. Which source fits?|NIBRS records detailed law enforcement incident data.
2|Which national victimization survey is designed to capture experiences even when victims never contacted police?|The NCVS asks people about victimization directly.
3|A small business sends an internet crime complaint to the FBI’s dedicated complaint center. Which source receives it?|IC3 receives internet crime complaints.
4|A researcher anonymously asks participants which prohibited actions they personally committed. Which method is being used?|Respondents report their own offending.
0|Adding IC3 and police counts always produces a count of unique incidents.|A victim can report the same event through multiple channels.
`)
set('Measurement problems','Session 10 · Crime measurement','Dark figure of crime|Recall error|Selection bias|Double counting|Classification inconsistency',`
1|A victim never notices an offense and it never appears in official records. What larger measurement problem does this illustrate?|Official counts omit undetected or unreported offenses.
2|A respondent honestly remembers last year’s event as happening last week. What affects the survey?|The respondent misremembers when the event occurred.
3|A survey advertised only in a fraud support group is used to estimate fraud prevalence among all students. What is the main concern?|The recruitment process favors people with fraud experiences.
5|Two agencies record the same kind of online fraud using different labels. What undermines comparison?|Different coding practices make similar incidents appear different.
0|A rise in recorded complaints proves the underlying incidence rose by the same proportion.|Changing awareness and reporting behavior can also increase complaints.
`)
set('Hacker history','Sessions 13–14','Phone phreaking|Early hacker ethic|Commercial security industry|Crime as a service|Digital vigilantism',`
1|A documentary follows enthusiasts exploring telephone networks in the 1970s. What historical practice does it describe?|Phone phreaking centered on telephone systems.
2|A computing club values sharing information, curiosity and technical ingenuity more than formal credentials. Which tradition fits?|Early hacker communities often valued knowledge and demonstrated skill.
3|Researchers begin finding paid work at firms devoted to protecting computer systems in the 1990s. Which trend does this illustrate?|Security expertise was becoming a commercial profession.
4|An illicit market lets customers rent a capability rather than build it. Which development lowers the expertise required to participate?|Service markets separate the provider’s expertise from the customer’s.
0|Early hacker communities were defined exclusively by financial motives.|Curiosity, reputation and technical challenge were also important.
`)
set('Rogers’ typology','Session 13 · Hacker typologies','Newcomer|Coder|Old guard hacker|Internal|Professional criminal',`
1|A novice relies on ready-made tools and has little understanding of how they work. Which label fits best?|Rogers associates newcomers with reliance on existing tools.
2|A group member specializes in writing software for others. Which role emphasizes programming itself?|The coder’s defining contribution is writing code.
3|A veteran values intellectual challenge and exploration above money or political influence. Which category fits best?|Old guard hackers prize technical exploration.
4|Which label identifies someone specifically by their position within the affected organization?|Internals have an organizational relationship to the target.
0|Technical skill alone reliably distinguishes a professional criminal from a politically motivated actor.|Different motives can accompany the same level of skill.
`)
set('Fraud categories','Scammers and Types of Scams · Slides 6–16','Consumer investment fraud|Products and services fraud|Employment fraud|Prize or grant fraud|Phantom debt collection',`
5|A caller demands immediate payment for a loan that never existed. What is the primary fraud category?|A fictitious obligation is the distinguishing clue.
3|A fake recruiter charges a fee for a job that does not exist. What did the target expect to obtain?|The central promise is employment.
4|A message says the recipient has won a contest and needs to pay to claim the winnings. Which category fits?|The promise of prize money drives the payment.
2|A fake retailer accepts payment for a phone it never intends to deliver. Which category fits?|The buyer expects a product in exchange for payment.
1|A fraud case can involve cryptocurrency payments without involving investment fraud.|The promised benefit determines the category. Payment method is context.
`)
set('Fraud case analysis','Scammers and Types of Scams · Slides 7–16','Charity fraud|Relationship or trust fraud alone|Combined relationship and investment fraud|Investment fraud without a relationship component|Phantom debt collection',`
3|A dating contact builds trust for months and encourages increasingly large deposits into a fictitious trading platform. Which classification captures both parts?|The pattern sometimes called pig butchering combines trust building and promised returns.
1|A page impersonates a relief organization and diverts donations. Which category best fits the donor’s intent?|The donor intends to help a charitable cause.
2|A supposed romantic partner requests money for an invented family emergency. No investment is offered. Which category fits?|The relationship itself motivates the payment.
4|An anonymous fake brokerage advertisement promises unusually high returns. There is no personal relationship. Which category fits?|The target expects gains on invested funds.
0|An early successful withdrawal proves that a trading platform is legitimate.|A small payout can build confidence before larger requests.
`)
set('Persuasion principles','Online Fraud · Slides 9–20','Reciprocity|Scarcity|Authority|Commitment and consistency|Social proof',`
5|A hesitant customer is shown hundreds of supposed testimonials. Which principle uses others’ apparent approval?|People may treat group behavior as evidence when uncertain.
4|A person agrees to increasingly large requests because backing out would contradict an earlier commitment. Which principle fits?|The pressure comes from staying consistent with a prior decision.
1|A stranger provides a free favor. The recipient then feels obligated to help in return. What is at work?|Reciprocity creates a perceived debt.
3|A caller invokes an official title and institutional credentials to gain compliance. Which principle is central?|The request draws power from perceived authority.
0|“Only two places remain” primarily illustrates liking.|Limited availability signals scarcity. Liking relies on affinity.
`)
set('Online interpersonal harm','October 29 and November 3 · Course definitions','Cyberbullying|Cyberharassment|Cyberstalking|Digital self-harm|Ordinary disagreement',`
1|A group of minors repeatedly and deliberately humiliates another minor online. Their audience gives them a power advantage. Which course label is most specific?|The course emphasizes repeated intentional harm between minors and a power imbalance.
2|An adult sends one abusive message to another adult. No continued contact or safety threat is described. Which broad course label fits?|Harassment can encompass a single abusive incident.
3|An adult repeatedly follows a former partner’s online activity, escalates threats and causes fear for personal safety. What is the most specific label?|Repeated threatening conduct and fear distinguish stalking from an isolated insult.
4|A student creates anonymous posts insulting themselves so others believe a stranger wrote them. Which term applies?|The author and the apparent target are the same person.
1|Two minors disagreeing online is insufficient evidence of cyberbullying.|Age alone does not establish intentional, repeated harm.
`)
set('Audience and impact','October 29 · Cyberbullying','Power imbalance|Persistence|Anonymity|Underreporting|Overlap with offline victimization',`
1|A popular student can mobilize hundreds of followers against one isolated classmate. What does the audience create?|Unequal social reach can make it difficult for the target to respond.
2|A harmful post remains available and keeps resurfacing after school ends. Which property keeps the harm present over time?|Content can remain accessible beyond the original incident.
3|A target cannot identify which classmate is behind an insulting account. What characteristic matters here?|The author’s identity is concealed.
4|A minor avoids seeking help because they worry a parent will confiscate their phone. What does this contribute to in complaint data?|Unreported incidents are absent from complaint counts.
1|Someone targeted in person may also experience online victimization.|Offline and online experiences can overlap.
`)
set('Evidence in a case','November 3 · Slides 3–10','Repeated conduct and fear for safety|The participants’ ages|The author and target are identical|The size of the audience|The platform’s brand',`
1|What additional evidence most strongly supports classifying a single reported insult as part of cyberstalking?|A pattern of threats or frightening conduct supports the more specific classification.
2|Under the lecture’s terminology, which fact helps distinguish bullying among minors from harassment involving adults?|The course uses age to distinguish these terms.
3|Which discovery most directly supports digital self-harm instead of an attack by another person?|The target authored the anonymous abuse.
4|Which fact most directly indicates the potential reach of one humiliating public post?|Audience size indicates how many people might see the content.
0|The name of the messaging app is enough to classify an incident as stalking.|Classification depends on behavior, repetition and harm.
`)
set('Intimate partner violence','November 3 · Slides 12–20','Tension building|Abusive incident|Reconciliation|Calm|No fixed stage can be inferred',`
3|In the lecture’s cycle, which stage involves apologies and promises immediately after an abusive incident?|Reconciliation follows the incident in this model.
4|Which stage follows reconciliation and precedes renewed tension in the model?|A period of calm can precede another buildup.
1|In the model, which stage immediately precedes the abusive incident?|The model describes mounting tension before the incident.
5|A case report says only that a survivor owns a smartphone. Which stage does this establish?|Device ownership provides no evidence of a stage.
0|Every abusive relationship must pass through all four stages in the same order.|The model illustrates a possible recurring pattern, not a universal rule.
`)
set('Technology and control','November 3 · Slides 12–20','Mutual coordination|Coercive monitoring|Financial control|Social isolation|Continued harm after separation',`
2|A partner demands location access at all times and punishes refusal. What is the main function of the app here?|Compulsion turns a convenience into a means of control.
1|Two partners freely share arrival times and either can stop without consequences. Which reading best fits the facts?|Voluntary, revocable sharing supports coordination.
3|One partner uses exclusive control of digital banking to prevent the other from paying for necessities. Which dimension is clearest?|Restriction of access to money is financial control.
4|A partner pressures someone to cut off contact with friends and family. Which effect is most direct?|The pressure reduces access to social support.
0|Separation always ends technology-facilitated abuse.|Monitoring or harassment can continue or escalate after separation.
`)
set('Krone’s typology','November 10 · Slides 12–16','Browser|Trawler|Non-secure collector|Secure collector|Distributor',`
2|In Krone’s typology, which label describes actively seeking abuse material on the open web, with no exchange described?|Active searching distinguishes a trawler from a browser.
1|A case describes an accidental encounter with abuse material followed by retention. Which category fits the lecture definition?|A browser encounters it by chance and keeps it.
3|Which collector category is defined by exchanges in open settings?|The lecture calls a collector in open exchanges non-secure.
4|Which collector category is associated with closed, protected groups?|The term secure describes the closed setting of the exchange.
1|A collector can exchange material without dissemination being their primary goal.|The lecture distinguishes exchanging to collect from sharing as the primary activity.
`)
set('Roles and harms','November 10–12 · Online child safety','Groomer|Physical abuser|Producer|Distributor|Private fantasy category',`
1|Which Krone role focuses on developing contact with a child for exploitation?|The defining behavior is establishing exploitative contact.
3|Which role is specifically associated with recording abuse?|Production centers on making a record of the abuse.
4|A case identifies dissemination as the primary activity. Which role is most directly described?|Distribution centers on sharing.
2|Which role centers on contact abuse when recording is secondary?|The classification follows the primary conduct.
1|The same individual can meet descriptions of more than one role.|The categories describe behaviors that can overlap.
`)
set('Recognizing digital harms','November 12 · Slides 9–14','Sextortion|Sharenting|Deceptive design|Digital self-harm|Doxxing',`
1|Someone demands money under threat of releasing intimate images. Which term most precisely identifies the coercion?|The threatened disclosure is used as leverage to extract payment.
2|A parent routinely posts family updates revealing a child’s school and schedule. Which term describes the posting practice?|Sharenting creates a digital record about a child through adult posts.
3|A game uses multiple virtual currency conversions that obscure the real cost of a purchase. Which concept fits?|The design makes it difficult to evaluate the price.
5|Someone publishes another person’s private home address to expose them to strangers. Which term describes the disclosure?|Doxxing involves exposing personal identifying information.
0|Sextortion can only involve demands for money.|Demands may involve other forms of coercion as well.
`)
set('Safety by Design','November 12 · Slide 17','Service provider responsibility|User empowerment and autonomy|Transparency and accountability|User responsibility alone|None of the three principles',`
1|A service introduces private defaults for new child accounts before anyone changes a setting. Which principle is most direct?|The provider assumes responsibility for reducing foreseeable risk.
2|A service gives users accessible controls to manage contact and choose who sees posts. Which principle emphasizes personal choice?|Usable controls give people agency over their experience.
3|A service publishes enforcement outcomes and explains how appeals are handled. Which principle fits?|Public explanations and measurable outcomes support accountability.
4|A company says children must handle every risk themselves and refuses to change any features. What position has it taken?|Shifting the entire burden to users conflicts with provider responsibility.
0|Safety by Design requires waiting for a complaint before considering risks.|Design decisions can address foreseeable risks before incidents occur.
`)
set('Design case review','November 12 · Genshin Impact discussion','Price transparency|Probability disclosure|Parental authorization|Data minimization|Accessible reporting',`
1|Which change most directly helps a player understand how much real money a virtual purchase costs?|Showing the real price reduces the need for conversions.
2|A purchase gives a randomized reward. What helps the player evaluate the chance of receiving a rare item?|Clear odds communicate the likelihood of each outcome.
3|A product team wants a caregiver’s permission before a minor can make certain purchases. What is the direct control?|Authorization addresses who approves the transaction.
4|An app stops collecting precise location when a broad region is adequate. What privacy principle does this illustrate?|Data minimization limits collection to what is needed.
0|Publishing accurate odds alone necessarily makes the real price of an item clear.|Likelihood and price are separate pieces of information.
`)
set('Conflict and motive','Cyberterrorism and Conflict · Slides 5–10','Hacktivism|Cyberterrorism under the lecture test|Strategic cyberwarfare|Financially motivated crime|Insufficient evidence',`
1|A digital protest promotes a political cause but causes no widespread fear. Which category is the best fit?|Political advocacy can motivate hacktivism without meeting both terror criteria.
2|A group acts for an ideological cause and deliberately produces widespread fear in society. Which course category meets both conditions?|The lecture asks for social or political ideology and widespread public fear.
3|A state conducts a strategic digital operation in support of military objectives. Which lecture category most directly fits?|The strategic military objective points to cyberwarfare.
4|An extortion group targets a hospital solely for profit. The disruption alarms the public. What motive is established?|Serious harm alone does not supply the missing ideological motive.
0|Targeting a government website automatically proves cyberterrorism.|The identity of the target cannot establish both conditions.
`)
set('Digital piracy','November 24 reflection · Sessions 4–5','Access barriers|Definitions favorable to piracy|Differential reinforcement|Denial of injury|Appeal to higher loyalties',`
1|A film disappears from every subscription a student can use. Which factor most directly changes the legal alternatives?|Limited availability increases the difficulty of lawful access.
2|A forum teaches that copying is acceptable whenever a subscription feels overpriced. Which Akers concept describes the attitude?|Definitions convey when group members see conduct as acceptable.
3|A member shares unauthorized copies more frequently after receiving praise. What explains the increase?|Rewarding reactions can increase repetition.
5|“I did it to help my classmates get the reading.” Which neutralization places a group obligation first?|The explanation prioritizes classmates over the ordinary rule.
1|Peer reassurance can reduce perceived risk while the actual risk stays the same.|Reassurance may change perceived risk without changing the underlying hazard.
`)
set('Digital vigilantism','December 1 · Doxxing case discussion','Doxxing without clear vigilantism|Digital vigilantism involving doxxing|Formal reporting|Routine platform moderation|Insufficient evidence of any of these',`
2|A crowd publishes a suspected wrongdoer’s private details and organizes pressure to have them fired as punishment. Which description fits both actions?|Exposure and an effort to impose punishment outside formal procedures are both present.
1|A person exposes private identifying details for attention. Nothing suggests an effort to punish a perceived wrong. What is established?|The disclosure is clear, but the punitive motive has not been shown.
3|A witness privately submits evidence to the appropriate investigators. Which process is illustrated?|The witness uses an established reporting process.
4|A platform’s review team applies its published rules and removes a violating post. What is described?|The platform acts through its ordinary enforcement procedure.
1|A confident online crowd can still misidentify a person and cause harm.|Group agreement does not establish that the identification is accurate.
`)
set('Insider risk','Supplemental review · Week 15','Accidental disclosure|Negligent handling|Intentional misuse for profit|Intentional sabotage|External misconduct only',`
1|A staff member follows the prescribed procedure but selects a similarly named recipient by mistake. There is no evidence of ignored rules. What is the narrowest conclusion?|An honest error establishes accidental disclosure. Negligence requires additional evidence.
2|An employee knowingly skips a required recipient check to save time and unintentionally sends a document to the wrong person. What best describes the handling?|The person disregarded a required precaution without intending the resulting harm.
3|An authorized employee deliberately sells confidential customer records. Which category best describes the motive?|The employee intentionally abuses access for financial gain.
4|A disgruntled staff member deliberately destroys work solely to interrupt operations. Which category fits?|The intended outcome is disruption.
0|Insider risk always requires malicious intent.|People with legitimate access can cause harm through mistakes as well as deliberate actions.
`)
set('Mixed case review','Application and review · Sessions 3–5 and 9','General strain theory|Social learning theory|Techniques of neutralization|Routine activity theory|Deterrence theory',`
1|A student loses a scholarship, feels angry and considers fraud as a coping response. Which theory best explains the pressure?|Loss of a valued resource and the emotional response fit Agnew.
2|The student then copies a friend’s behavior and earns praise. Which theory explains how the behavior spreads?|Imitation and reinforcement are central to Akers.
3|The student argues that no one suffered a loss. Which framework specifically calls this denial of injury?|Sykes and Matza describe justifications for departing from conventional rules.
4|A marketplace adds a capable guardian where an offender and suitable target previously met unobserved. Which theory directly names the missing element?|Guardianship changes opportunity in routine activity theory.
1|A response can reduce opportunities through supervision and also deter by raising perceived certainty of punishment.|Different theories can explain different mechanisms of one intervention.
`)
