// Fail Life content. Edit text, storylines and tables here; game.js holds the logic.
// Storyline choice: { label, result, fx, next }. fx keys: h (hope), m (money), s (stress), rent,
// up/down (raise or lower an area), bluff, post, roll: { skill, pass, passFx, fail, failFx }.

// Failure lines for each action, shown when an attempt does not succeed.
export const FAIL = {
  jobReject: [
    'Rejection email arrives in 38 seconds. They used your name wrong.',
    'You get an interview. They cancel 11 minutes before and never reschedule.',
    'Auto-reject. The subject line is just \'Update on your application\'.',
    'They hire someone with less experience who \'just seemed like a better fit\'.',
    'The recruiter ghosts after three enthusiastic emails from you.',
    'You pass the technical screen. The culture interview lasts 7 minutes.',
    'Position filled. They forgot to take the listing down.',
    'You make it to final round. They go with the internal candidate.',
    'They say they\'ll keep your resume on file. You know what that means.',
    'You never hear back. The listing is still up three weeks later.'
  ],
  jobWorked: [
    'You get hired on a construction site. Every cut is too short. They send you home after the first day.',
    'You land a job at Subway. You put meat on a vegetarian sandwich. Fired before the end of the shift.',
    'Warehouse job. Day one. You reverse the forklift into a rack. They walk you out.',
    'You start as a barista. You mix up the oat milk and regular milk three times. Manager cuts your hours to zero.',
    'Retail job secured. You accidentally give a customer $20 extra in change. Terminated same afternoon.',
    'You get a moving job. Drop a dresser down a flight of stairs on the first job. Never called again.',
    'Dishwasher position. You break three plates in the first hour. They decide they don\'t need the help.',
    'You start at a call center. You hang up on a customer by accident twice. Gone by lunch.',
    'Landscaping crew takes you on. You mow over a sprinkler head. Paid for the day and told not to come back.',
    'You get a delivery driver gig. Wrong address three times in a row. Deactivated by the evening.',
    'Temp office job. You reply-all to a sensitive email. They don\'t need you tomorrow.',
    'You start at a pizza place. Burn the first two pizzas. Manager says they\'ll \'call you\'.',
    'You land a painting job. Wrong color on half a wall before anyone notices. Sent home.',
    'Security guard night shift. You fall asleep in the chair. Camera catches it. Done.',
    'You get a job stocking shelves. You put the dairy in the wrong cooler. Entire section spoiled. Fired.'
  ],
  date: [
    'Left on read for 6 days. Then a like on your old story.',
    'They reply: \'haha wait is this real?\'',
    'She says yes, then cancels twice, then stops responding.',
    'You ask. They say they\'re \'focusing on themselves right now\'.',
    'Mutual friend later tells you they thought you were joking.',
    'They agree to coffee. Bring a friend. The friend does most of the talking.',
    'You get a polite \'you\'re really nice but...\' text at 11:47pm.',
    'They match with you, chat for two days, then unmatched without warning.',
    'First date goes okay. Second date they bring up an ex the entire time and never text again.',
    'You get a number. Text for three days. Then the replies turn into one-word answers and stop.',
    'They seem interested. You make a joke that lands wrong. The energy dies and never recovers.',
    'Good first date. You overthink the follow-up text for 14 hours. By then they already moved on.',
    'You get a second date. Spend the whole time trying too hard. They say they\'ll \'let you know\'.'
  ],
  bizReject: [
    'You launch. Crickets. Your mom likes the Instagram post.',
    'A competitor launches the exact same idea the same week with better branding.',
    'You spend $180 on ads. Zero conversions. The pixel wasn\'t set up right.',
    'Someone steals your landing page copy and ranks higher.',
    'Domain expires while you\'re figuring out taxes. Someone else buys it.',
    'You build the whole funnel. Zero opt-ins after two weeks.',
    'The \'hot offer\' you copied is already saturated. No one bites.',
    'You post every day for a month. Three likes total, all from bots.'
  ],
  bizWorked: [
    'Three sales. One chargeback. Platform flags the account.',
    'Your first customer asks for a refund because \'it didn\'t change their life\'.',
    'You get featured on a small newsletter. Zero signups follow.',
    'First week: 11 sales. Second week: chargebacks and a 1-star review that kills momentum.',
    'You get a wholesale order. Ship it late. They cancel the relationship and leave a public complaint.',
    'A bigger account almost signs. They ghost after the discovery call. You never hear why.',
    'You hit a few hundred in a weekend. Platform changes the algorithm the next Monday. Traffic dies.',
    'Early customers love it. Then one loud complaint post spreads and new buyers disappear.'
  ],
  gym: [
    'You pull something minor on the second set. Walk home slower.',
    'The only open machine is the one next to the guy who grunts at max volume.',
    'You go. Forget headphones. Leave after 12 minutes.',
    'New personal best on push-ups. No one is there to see it. You still feel the same.',
    'You meal prep for the week. Eat half of it by Wednesday out of stress.',
    'Someone films a reel in front of the only free rack for 8 minutes.',
    'You feel strong for once. Then check the mirror under the harsh lights.',
    'Motivation lasts exactly until you get home and open the fridge.',
    'You finally feel consistent for 9 days. Then you get sick and lose the streak and the habit.',
    'You hit a small milestone. Immediately compare yourself to someone further ahead and quit for the week.'
  ],
  social: [
    'Conversation dies after 90 seconds. They never text first again.',
    'You invite people. Two say maybe. Zero show up.',
    'Group chat goes quiet the moment you send something.',
    'You try a hobby meetup. Everyone already knows each other.',
    'They laugh at your joke. The laugh is polite. The topic changes immediately.',
    'You reconnect with an old friend. They are very busy. Forever.',
    'You go to the event. Stand near the wall. Leave early.',
    'Someone introduces you as \'that guy who tried the thing that didn\'t work\'.',
    'You actually click with someone at an event. Exchange numbers. They never reply to the first text.',
    'A group invites you out once. You go. They never invite you again and the chat goes quiet.'
  ],
  skill: [
    'You finish a course. Certificate goes in a folder you never open again.',
    'Tutorial says \'easy\'. You are stuck on step 4 for two hours.',
    'You practice daily for a week. Then life happens. Streak dies.',
    'Someone half your age is already better and posts about it casually.',
    'You build a small project. Zero stars. Zero comments.',
    'The skill becomes saturated the month you get decent at it.',
    'You watch 14 hours of videos. Still can\'t do the basic version cleanly.',
    'You tell people you\'re learning it. They ask how it\'s going. You change the subject.',
    'You finally understand a hard concept. Next lesson makes you feel like a beginner again.',
    'You finish a project you\'re proud of. Post it. Silence. Motivation evaporates.'
  ],
  family: [
    'Mom asks if you’ve considered what Brayden does.',
    'She puts you on speaker. Your aunt has opinions.',
    'The call is 40 minutes about her neighbor’s fence.',
    'She says she’s proud of you. Then asks which job you have again.'
  ]
};

// The side hustle scam text.
export const BIZ_OP_FAIL = 'You bought a \'business opportunity\'. They took almost everything you had, told you that you would fail, and refused the refund.';

// Lines logged when a day ends.
export const DAY_END = [
  'Another day ends. Nothing particularly improved.',
  'You go to bed slightly more tired than yesterday.',
  'The quiet of the evening feels heavier than usual.',
  'Tomorrow is a new day. The universe is already preparing its answers.',
  'You scroll one last time before sleep. It does not help.',
  'Rent is still due. The plant is still dying. You are still here.'
];

// Timeline posts. Used for ambient posts that arrive on their own and for end-of-day chatter.
export const SOCIAL_POSTS = [
  {
    user: 'OldCollegeFriend',
    handle: '@mike_gotpromoted',
    text: 'Just hit 6 figures. Grateful doesn\'t even cover it. Hard work pays off.',
    avatar: 'M'
  },
  {
    user: 'Ex',
    handle: '@notlookingback',
    text: 'Finally dating someone who actually has their life together. Night and day difference.',
    avatar: 'E'
  },
  {
    user: 'GymBro',
    handle: '@gainsonly',
    text: 'New PR today. Consistency is everything. No excuses.',
    avatar: 'G'
  },
  {
    user: 'StartupGuy',
    handle: '@shippedit',
    text: 'We just closed our seed round. From idea to funded in 4 months. Insane.',
    avatar: 'S'
  },
  {
    user: 'MomGroup',
    handle: '@proudparent',
    text: 'My kid just got into their dream school. Tears. So proud.',
    avatar: 'P'
  },
  {
    user: 'LocalBiz',
    handle: '@mainstsuccess',
    text: 'Best month ever. Thank you to everyone who supported us from day one.',
    avatar: 'L'
  },
  {
    user: 'CareerCoach',
    handle: '@landedthejob',
    text: 'Client just accepted an offer 40% above asking. This is why we do the work.',
    avatar: 'C'
  },
  {
    user: 'TravelCouple',
    handle: '@passportstamps',
    text: 'Third country this year. Life is short. Book the flight.',
    avatar: 'T'
  },
  {
    user: 'FitnessInfluencer',
    handle: '@transformed',
    text: '1 year transformation. The version of me from last year wouldn\'t recognize this.',
    avatar: 'F'
  },
  {
    user: 'HappyCouple',
    handle: '@engagedlife',
    text: 'She said yes. Best day of my life. Still in shock.',
    avatar: 'H'
  },
  {
    user: 'TechBro',
    handle: '@justshipped',
    text: 'Launched at 9am. $12k in revenue by lunch. Product-market fit is real.',
    avatar: 'T'
  },
  {
    user: 'OldFriend',
    handle: '@backhome',
    text: 'Bought the house. Closing next month. Still doesn\'t feel real.',
    avatar: 'O'
  },
  {
    user: 'SomeoneYouKnow',
    handle: '@quietflex',
    text: 'Quietly locked in for 18 months. Results speaking now.',
    avatar: 'Q'
  },
  {
    user: 'Recruiter',
    handle: '@hiringfast',
    text: 'Still looking for strong candidates. DM me if you\'re serious about leveling up.',
    avatar: 'R'
  },
  {
    user: 'MotivationPage',
    handle: '@noexcuses',
    text: 'While you\'re making excuses, someone else is making progress.',
    avatar: 'N'
  },
  {
    user: 'Random',
    handle: '@justsaying',
    text: 'Some of y\'all need to stop waiting for the perfect moment and just start.',
    avatar: 'J'
  },
  {
    user: 'Alumni',
    handle: '@classofwhatever',
    text: 'Insane how different everyone\'s lives look 5 years later.',
    avatar: 'A'
  },
  {
    user: 'Neighbor',
    handle: '@newcarenergy',
    text: 'Treated myself. Deserved it after the year I\'ve had.',
    avatar: 'N'
  },
  {
    user: 'Creator',
    handle: '@wentviral',
    text: '1.2M views overnight. Still processing. Thank you.',
    avatar: 'C'
  },
  {
    user: 'ThatGuy',
    handle: '@alwayswinning',
    text: 'Another win. Stack them. Don\'t stop.',
    avatar: 'W'
  },
  { user: 'OldCollegeFriend', handle: '@mike_gotpromoted', text: 'Morning run, closed a deal before breakfast. You love to see it.', avatar: 'M' },
  { user: 'OldCollegeFriend', handle: '@mike_gotpromoted', text: 'Weekend in Aspen. Don’t ask how. (Ask how.)', avatar: 'M' },
  { user: 'Ex', handle: '@notlookingback', text: 'Therapy is great. Highly recommend. For other people.', avatar: 'E' },
  { user: 'Ex', handle: '@notlookingback', text: 'New city, new me, new playlist.', avatar: 'E' },
  { user: 'TechBro', handle: '@justshipped', text: 'Day 400 of building in public. Revenue: a lot of followers.', avatar: 'T' },
  { user: 'TechBro', handle: '@justshipped', text: 'Hot take: sleep is a subscription you can cancel.', avatar: 'T' },
  { user: 'GymBro', handle: '@gainsonly', text: 'Rest days are a mindset. I do not have that mindset.', avatar: 'G' },
  { user: 'GymBro', handle: '@gainsonly', text: 'Protein shakes today: 7. Personal best.', avatar: 'G' },
  { user: 'Mom', handle: '@proudparent', text: 'Does anyone know how to turn off the caps lock? ASKING FOR ME.', avatar: 'P' },
  { user: 'Mom', handle: '@proudparent', text: 'Made too much lasagna. Brayden is coming. You are welcome too.', avatar: 'P' },
  { user: 'Neighbor', handle: '@dave_next_door', text: 'To whoever keeps parking on my curb: I know where you live. It is next door.', avatar: 'N' },
  { user: 'Neighbor', handle: '@dave_next_door', text: 'Has anyone seen a goose?', avatar: 'N' },
  { user: 'Coworker', handle: '@circleback', text: 'Per my last email, per my last email.', avatar: 'C' },
  { user: 'Coworker', handle: '@circleback', text: 'Reminder: the microwave is not a place for fish.', avatar: 'C' }
];

// People who post on the timeline.
export const CAST = {
  mike: { user: 'OldCollegeFriend', handle: '@mike_gotpromoted', avatar: 'M' },
  ex: { user: 'Ex', handle: '@notlookingback', avatar: 'E' },
  tech: { user: 'TechBro', handle: '@justshipped', avatar: 'T' },
  gym: { user: 'GymBro', handle: '@gainsonly', avatar: 'G' },
  mom: { user: 'Mom', handle: '@proudparent', avatar: 'P' }
};

// Timeline reactions to a failed attempt: [person, text].
export const REACT = {
  job: ['mike', 'Some people just can’t keep a job. Not naming names.'],
  date: ['ex', 'Heard someone’s still shooting their shot. Cute.'],
  biz: ['tech', 'Not every idea needs a landing page.'],
  gym: ['gym', 'Watched a guy quit after one set. Couldn’t be me.'],
  social: ['mike', 'Amazing night with the whole crew!! (Everyone who matters.)'],
  skill: ['tech', 'Learned it in a weekend. Honestly easy.'],
  family: ['mom', 'So proud of your cousin Brayden!!'],
  rent: ['mike', 'Love being a homeowner. No landlord, no stress.'],
  meltdown: ['ex', 'saw something wild in the cereal aisle today']
};

// Life areas: label, text when you win one, and the timeline reaction to the win.
export const AREAS = {
  job: {
    label: 'Career',
    win: 'Friday comes and you still work there. This is a real job.',
    post: ['mike', 'hold on. who hired you??']
  },
  date: {
    label: 'Love',
    win: 'They text back. A whole sentence. You are seeing someone.',
    post: ['ex', 'not jealous. just asking who that is.']
  },
  biz: {
    label: 'Hustle',
    win: 'A repeat customer. On purpose. The hustle pays a little every day.',
    post: ['tech', 'ok but what’s your churn']
  },
  gym: { label: 'Gym', win: 'Two straight weeks. It stuck.', post: ['gym', 'ok. I see you.'] },
  social: {
    label: 'Friends',
    win: 'Someone texts you first. You have a friend.',
    post: ['mike', 'since when do you have plans?']
  },
  skill: {
    label: 'Skill',
    win: 'It clicks. You are actually good at this.',
    post: ['tech', 'can you show me how you did that?']
  },
  family: {
    label: 'Family',
    win: 'Mom believes in you. Family will cover one missed rent.',
    post: ['mom', 'My baby is doing SO well!!']
  }
};

// Career ladder, lowest rung first.
export const CAREER = ['Trainee', 'Associate', 'Senior', 'Manager', 'CEO'];

// Daily pay for each career level (0 = unemployed).
export const PAY = [0, 30, 55, 85, 130, 200];

// Top level for each life area.
export const MAX = { job: 5, date: 4, biz: 3, gym: 5, social: 3, family: 3 };

// Relationship stage messages, in order.
export const STAGE_MSG = [
  'You are seeing someone.',
  'It is a real relationship.',
  'Going steady. Now last a year.',
  'You got married.'
];

// Failed promotion lines.
export const PROMO_FAIL = [
  'The promotion goes to someone named Tyler.',
  'Your review says “keep it up.” Nothing else.',
  'They give you more work instead of a title.'
];

// Failed relationship lines.
export const DATE_FAIL = [
  '“Can we not label this?”',
  'They need to think. They think for a long time.',
  'Wrong moment. They were mid-sneeze.'
];

// How much Charisma, Intelligence and Strength help each area: [cha, int, str].
export const WEIGHT = {
  job: [0.02, 0.06, 0.01],
  biz: [0.02, 0.06, 0.01],
  date: [0.06, 0.02, 0.01],
  social: [0.06, 0.02, 0.01],
  family: [0.06, 0.02, 0.01],
  gym: [0.01, 0.02, 0.06],
  skill: [0.01, 0.02, 0.01]
};

// Random disasters: [what it hits, text]. They only hit things you have.
export const DISASTERS = [
  ['job', 'A meteor hits your desk. Only your desk. You are demoted.'],
  ['date', 'Your partner moves to Portugal to “find themselves.”'],
  ['money', 'Your bank “updates its systems.” Half your money does not survive.'],
  ['house', 'A sinkhole takes your house. Insurance calls it “an act of ground.”'],
  ['skill', 'You wake up and forget something you were good at.'],
  ['gym', 'You sneeze and pull everything.'],
  ['gear', 'A raccoon moves into your bag. It leaves with your best item.']
];

// How dumb a choice is, for the obituary. The highest score becomes the dumbest moment.
export const DUMB = {
  'Fight it': 6,
  'Blame the goose': 6,
  'Say it was tofu again': 6,
  'Insist it’s tofu': 5,
  'Wing it': 5,
  Reply: 4,
  'Post back': 4,
  'Arm-wrestle him': 6,
  'Recruit Mom': 6,
  'Buy a lookalike': 5,
  'Drink it': 5,
  'Say it’s compounding': 5,
  'Wing the toast': 4,
  'Lie confidently': 4
};

// Storylines. area: the action that makes it likelier. need(state): a requirement. No area: fully random.
export const EVENTS = {
  sub: {
    area: 'job',
    text: 'A customer says you put meat on their veggie sub.',
    choices: [
      {
        label: 'Apologize and comp it',
        result: 'They stare, then take the free cookie.',
        fx: { m: -8 },
        next: 'niceInterview'
      },
      { label: 'Insist it’s tofu', result: 'It was not tofu.', fx: { h: 4 }, next: 'badInterview' }
    ]
  },
  niceInterview: {
    text: 'Your interviewer is the veggie sub customer. They remember the cookie.',
    choices: [{ label: 'Shake their hand', result: 'Hired. Actually hired.', fx: { up: 'job' } }]
  },
  badInterview: {
    text: 'Your interviewer is the veggie sub customer. They remember everything.',
    choices: [
      {
        label: 'Say it was tofu again',
        result: 'Interview over in 40 seconds.',
        fx: { h: -8, s: 10 }
      },
      { label: 'Confess', result: 'They respect it. Barely. Still no job.', fx: { h: -2 } }
    ]
  },
  goose: {
    text: 'A goose follows you home and will not leave.',
    choices: [
      { label: 'Feed it', result: 'You now have a goose.', fx: { m: -5 }, next: 'gooseGift' },
      { label: 'Shoo it', result: 'It memorizes your face.', fx: { h: 2 }, next: 'gooseWar' }
    ]
  },
  gooseGift: {
    text: 'The goose drops a stranger’s $60 at your feet.',
    choices: [
      { label: 'Keep it', result: 'Finders, keepers, geese.', fx: { m: 60 }, next: 'owner' },
      { label: 'Turn it in', result: 'A good deed. You feel weirdly great.', fx: { h: 12 } }
    ]
  },
  owner: {
    text: 'The $60 had an owner. He has a photo of you and the goose.',
    choices: [
      { label: 'Pay him back', result: 'Fine.', fx: { m: -60 } },
      { label: 'Blame the goose', result: 'He is not buying it.', fx: { s: 20 } }
    ]
  },
  gooseWar: {
    text: 'The goose is waiting outside before your shift.',
    choices: [
      { label: 'Fight it', result: 'You lose. Visibly.', fx: { h: -8, s: 15 } },
      { label: 'Take the long way', result: 'Late. Docked pay.', fx: { m: -20 } }
    ]
  },
  loan: {
    area: 'social',
    text: 'Mike offers to “invest” $100 in you.',
    choices: [
      { label: 'Take it', result: 'Surely no strings.', fx: { m: 100 }, next: 'collect' },
      { label: 'Decline', result: 'He calls it pride. It might be.', fx: { h: 3 } }
    ]
  },
  collect: {
    text: 'Mike wants $130 back. Tonight.',
    choices: [
      { label: 'Pay up', result: 'You pay what you can.', fx: { m: -130 } },
      {
        label: 'Dodge him',
        result: 'He starts a thread about you.',
        fx: { s: 20, post: 'Thread: lending money to “friends”' }
      }
    ]
  },
  resume: {
    area: 'job',
    text: 'Add “Excel wizard” to your résumé?',
    choices: [
      { label: 'Lie', result: 'Recruiters love it.', fx: {}, next: 'demo' },
      { label: 'Stay honest', result: 'Zero callbacks. Clean conscience.', fx: { s: -10 } }
    ]
  },
  demo: {
    text: '“Great. Show us a pivot table. Now.”',
    choices: [
      { label: 'Wing it', result: 'You click something with confidence.', fx: { bluff: true } },
      { label: 'Fake a power outage', result: 'They can see your screen is on.', fx: { h: -4 } }
    ]
  },
  ex: {
    area: 'date',
    text: 'Your ex texts: “u up?”',
    choices: [
      {
        label: 'Reply',
        result: 'You type for 40 minutes. You send “ya.”',
        fx: { h: 6 },
        next: 'screenshot'
      },
      { label: 'Block', result: 'Peace. Suspicious, unfamiliar peace.', fx: { s: -12 } }
    ]
  },
  screenshot: {
    text: 'Your ex posted a screenshot of your reply.',
    choices: [
      { label: 'Post back', result: 'It does not go your way.', fx: { h: -10, s: 10 } },
      { label: 'Say nothing', result: 'Dignity. Some.', fx: { s: -5 } }
    ]
  },
  ferret: {
    need: s => !s.house,
    text: 'Your landlord asks you to watch his ferret. It is “mostly” trained.',
    choices: [
      {
        label: 'Say yes',
        result: 'He hands you $20 and a glove.',
        fx: { m: 20 },
        next: 'ferretGone'
      },
      { label: 'Say no', result: 'He writes something down.', fx: {}, next: 'spite' }
    ]
  },
  ferretGone: {
    text: 'The ferret is gone. There is a new hole in the wall.',
    choices: [
      {
        label: 'Buy a lookalike',
        result: 'This one has a different personality.',
        fx: { m: -40 },
        next: 'lookalike'
      },
      { label: 'Confess', result: 'Honesty costs $10 a cycle.', fx: { rent: 10, h: -4 } }
    ]
  },
  lookalike: {
    text: 'The landlord says his ferret never used to bite.',
    choices: [
      {
        label: 'Act surprised',
        result: 'You gasp.',
        fx: {
          roll: {
            skill: 'cha',
            pass: 'He blames himself.',
            passFx: { h: 8 },
            fail: 'He scans its chip.',
            failFx: { rent: 20, s: 15 }
          }
        }
      },
      { label: 'Offer him a bandage', result: 'He accepts, suspiciously.', fx: { m: -5 } }
    ]
  },
  spite: {
    text: 'Your landlord has not forgotten the ferret thing.',
    choices: [
      { label: 'Apologize to the ferret', result: 'The ferret does not accept.', fx: { h: -5 } },
      { label: 'Stand firm', result: 'Rent goes up. Ferret tax.', fx: { rent: 15 } }
    ]
  },
  wedding: {
    area: 'family',
    text: 'Cousin Brayden invites you to his wedding. The registry starts at $40.',
    choices: [
      {
        label: 'Go with a gift',
        result: 'You buy the cheapest spoon set.',
        fx: { m: -40 },
        next: 'toast'
      },
      { label: 'Skip it', result: 'Mom sends every photo.', fx: { h: -5, s: -5 } }
    ]
  },
  toast: {
    text: 'Someone hands you the mic. You are the surprise toast.',
    choices: [
      {
        label: 'Wing the toast',
        result: 'You tap the glass too hard.',
        fx: {
          roll: {
            skill: 'cha',
            pass: 'Tears. Applause. Someone asks for your number.',
            passFx: { up: 'date', h: 8 },
            fail: 'You mention his ex. Twice.',
            failFx: { h: -12, s: 10 }
          }
        }
      },
      { label: 'Hide in the bathroom', result: 'You miss the cake.', fx: { h: -4 } }
    ]
  },
  bench: {
    area: 'gym',
    text: 'A man at the gym says you are on “his” bench.',
    choices: [
      { label: 'Move', result: 'You now train by the vending machine.', fx: { h: -5 } },
      {
        label: 'Arm-wrestle him',
        result: 'A crowd forms.',
        fx: {
          roll: {
            skill: 'str',
            pass: 'You win. You feel enormous.',
            passFx: { up: 'gym', h: 10 },
            fail: 'Something pops. It was you.',
            failFx: { down: 'gym', h: -8 }
          }
        },
        next: 'powder'
      }
    ]
  },
  powder: {
    text: 'The bench man offers you his “special” protein powder.',
    choices: [
      { label: 'Drink it', result: 'It was pancake mix and spite.', fx: { h: -4, s: 10 } },
      {
        label: 'Read the label',
        result: 'You squint.',
        fx: {
          roll: {
            skill: 'int',
            pass: 'It is chalk. You report him.',
            passFx: { h: 12 },
            fail: 'You cannot read it. You drink it anyway.',
            failFx: { h: -8 }
          }
        }
      }
    ]
  },
  guru: {
    area: 'biz',
    text: 'A man in a rented sports car will teach you passive income for $50.',
    choices: [
      { label: 'Pay him', result: 'He calls you “king.”', fx: { m: -50 }, next: 'module' },
      { label: 'Walk away', result: 'He calls you “broke-minded.”', fx: { s: 4 } }
    ]
  },
  module: {
    text: 'Module 1 is recruiting your family.',
    choices: [
      { label: 'Recruit Mom', result: 'She sends $60.', fx: { m: 60 }, next: 'momAsks' },
      {
        label: 'Demand a refund',
        result: 'You use your firm voice.',
        fx: {
          roll: {
            skill: 'cha',
            pass: 'He refunds you to make it stop.',
            passFx: { m: 50 },
            fail: 'He blocks you.',
            failFx: { h: -8 }
          }
        }
      }
    ]
  },
  momAsks: {
    text: 'Mom wants to know where her $60 went.',
    choices: [
      { label: 'Pay her back', result: 'She counts it in front of you.', fx: { m: -60 } },
      {
        label: 'Say it’s compounding',
        result: 'She asks what that means.',
        fx: {
          roll: {
            skill: 'int',
            pass: 'You explain. She is impressed.',
            passFx: { h: 6 },
            fail: 'You cannot explain. Family support drops.',
            failFx: { down: 'family', s: 10 }
          }
        }
      }
    ]
  },
  weekend: {
    area: 'job',
    need: s => s.lv.job > 0,
    text: 'Your boss asks you to work the weekend, unpaid, “for exposure.”',
    choices: [
      { label: 'Work the weekend', result: 'You miss two naps.', fx: { s: 20 }, next: 'credit' },
      { label: 'Refuse', result: 'Freedom. For now.', fx: { h: 6 }, next: 'newHire' }
    ]
  },
  credit: {
    text: 'Your boss presents your weekend work as his own.',
    choices: [
      {
        label: 'Speak up',
        result: 'Your voice cracks.',
        fx: {
          roll: {
            skill: 'cha',
            pass: 'The room turns. You get the title.',
            passFx: { up: 'job' },
            fail: '“Not a team player.” Demoted.',
            failFx: { down: 'job', h: -8 }
          }
        }
      },
      { label: 'Clap politely', result: 'You clap the longest.', fx: { h: -10 } }
    ]
  },
  newHire: {
    text: 'The new hire who said yes is now your supervisor.',
    choices: [
      { label: 'Congratulate them', result: 'They ask you to get coffee.', fx: { h: -8 } },
      { label: 'Outwork them', result: 'You stay late out of spite.', fx: { s: 18, h: 4 } }
    ]
  },
  plant: {
    text: 'Your plant has one leaf left.',
    choices: [
      {
        label: 'Give it everything',
        result: 'Premium soil. You eat crackers.',
        fx: { m: -15 },
        next: 'thriving'
      },
      { label: 'Let nature decide', result: 'Nature decides quickly.', fx: { h: -6 } }
    ]
  },
  thriving: {
    text: 'The plant is thriving. It is the only thing that is.',
    choices: [
      { label: 'Be proud', result: 'You show strangers photos.', fx: { h: 14 } },
      { label: 'Confide in it', result: 'Great listener. That worries you.', fx: { s: -20 } }
    ]
  },
  wallet: {
    text: 'You find a wallet with $80 and a photo of a very large man.',
    choices: [
      { label: 'Return it', result: 'He cries a little.', fx: {}, next: 'grateful' },
      { label: 'Keep the cash', result: 'Finders, keepers.', fx: { m: 80 }, next: 'largeMan' }
    ]
  },
  grateful: {
    text: 'The large man is a recruiter. He says honesty is rare.',
    choices: [
      { label: 'Take the interview', result: 'He vouches for you.', fx: { up: 'job' } },
      {
        label: 'Ask for cash instead',
        result: 'He is disappointed. He pays.',
        fx: { m: 30, h: -4 }
      }
    ]
  },
  largeMan: {
    text: 'The very large man knows where you live.',
    choices: [
      { label: 'Pay with interest', result: 'He thanks you, menacingly.', fx: { m: -100 } },
      {
        label: 'Stand your ground',
        result: 'You puff up.',
        fx: {
          roll: {
            skill: 'str',
            pass: 'He respects it. You keep the money.',
            passFx: { h: 8 },
            fail: 'You lose the money and gain a black eye.',
            failFx: { m: -80, h: -10 }
          }
        }
      }
    ]
  },
  parents: {
    area: 'date',
    need: s => s.lv.date > 0,
    text: 'Your partner wants you to meet their parents.',
    choices: [
      { label: 'Dress up', result: 'The shirt still has the tag.', fx: { m: -25 }, next: 'dinner' },
      {
        label: 'Postpone',
        result: 'You cite a “work thing.”',
        fx: {
          roll: {
            skill: 'cha',
            pass: 'They buy it.',
            passFx: { s: -5 },
            fail: 'They do not buy it.',
            failFx: { down: 'date', h: -6 }
          }
        }
      }
    ]
  },
  dinner: {
    text: 'Their dad asks for your five-year plan.',
    choices: [
      {
        label: 'Lie confidently',
        result: 'You say “logistics.”',
        fx: {
          roll: {
            skill: 'int',
            pass: 'He buys it. He likes you.',
            passFx: { h: 12 },
            fail: 'He has follow-up questions.',
            failFx: { down: 'date', h: -8 }
          }
        }
      },
      {
        label: 'Tell the truth',
        result: 'You say “rent.”',
        fx: {
          roll: {
            skill: 'cha',
            pass: 'Refreshing. You get seconds.',
            passFx: { h: 8 },
            fail: 'A long silence with gravy.',
            failFx: { h: -8, s: 10 }
          }
        }
      }
    ]
  },
  tutorial: {
    area: 'skill',
    text: 'A stranger asks you to “quickly” teach them what you just learned.',
    choices: [
      {
        label: 'Teach them',
        result: 'You clear your throat.',
        fx: {
          roll: {
            skill: 'int',
            pass: 'They are thrilled. You feel useful.',
            passFx: { h: 10 },
            fail: 'You teach it wrong. They are thrilled anyway.',
            failFx: { h: -6, s: 8 }
          }
        }
      },
      { label: 'Say you are busy', result: 'You are not busy.', fx: { s: -3 } }
    ]
  },
  karaoke: {
    area: 'social',
    text: 'Your friends drag you to karaoke.',
    choices: [
      {
        label: 'Sing',
        result: 'You pick a song with a key change.',
        fx: {
          roll: {
            skill: 'cha',
            pass: 'You can sing. Nobody expected that.',
            passFx: { up: 'social', h: 8 },
            fail: 'The key change wins.',
            failFx: { h: -10, s: 12 }
          }
        }
      },
      { label: 'Hold the coats', result: 'You are the coat person now.', fx: { s: -5 } }
    ]
  },
  exposure: {
    area: 'biz',
    text: 'Your first customer offers to pay in “exposure.”',
    choices: [
      { label: 'Accept', result: 'You get a tag in a post.', fx: { h: -4 } },
      {
        label: 'Demand real money',
        result: 'You use your invoice voice.',
        fx: {
          roll: {
            skill: 'cha',
            pass: 'They pay. Slowly, and with a sigh.',
            passFx: { m: 60 },
            fail: 'They ghost you and still use your work.',
            failFx: { h: -8, s: 8 }
          }
        }
      }
    ]
  }
};

// Storylines that can start a run of events. The rest only appear as follow-ups.
export const STARTERS = [
  'sub',
  'goose',
  'loan',
  'resume',
  'ex',
  'ferret',
  'wedding',
  'bench',
  'guru',
  'weekend',
  'plant',
  'wallet',
  'parents',
  'tutorial',
  'karaoke',
  'exposure'
];

// Items. slot: head, chest, pants, feet, neck, ring (either hand) or use (consumable).
// tier: shop (market and finds), sketchy (back-alley market slot and rare finds), find (finds only).
// fx: bonuses while worn (odds by area, also all and scavenge). use: effect of a consumable. auto: used by itself.
// set: pieces of the same set give a bonus when enough are worn (see SETS).
export const ITEMS = {
  fresh_cut: { name: 'Fresh Haircut', slot: 'head', tier: 'shop', price: 20, desc: 'You look like you have it together.', fx: { odds: { job: 0.03, date: 0.04 }, stressDay: 1 } },
  beanie: { name: 'Beanie of Resolve', slot: 'head', tier: 'shop', price: 12, desc: 'Warm. Slightly motivational.', fx: { calm: 0.25 } },
  headset: { name: 'Gaming Headset', slot: 'head', tier: 'shop', price: 35, desc: 'Chat is quiet. Chat is always quiet.', fx: { odds: { skill: 0.06, biz: 0.04, social: -0.05 } } },
  hardhat: { name: 'Hard Hat', slot: 'head', tier: 'shop', price: 18, desc: 'Nobody questions a hard hat.', fx: { gigPay: 6 }, set: 'worker' },
  headlamp: { name: 'Headlamp', slot: 'head', tier: 'shop', price: 16, desc: 'For dumpsters after dark.', fx: { odds: { scavenge: 0.12 } } },
  blazer: { name: 'Thrifted Blazer', slot: 'chest', tier: 'shop', price: 25, desc: 'The shoulders belong to someone taller.', fx: { odds: { job: 0.06, date: 0.03 }, stressDay: 2 }, set: 'office' },
  gym_tank: { name: 'Gym Tank', slot: 'chest', tier: 'shop', price: 15, desc: 'Sleeves are a state of mind.', fx: { odds: { gym: 0.06 } }, set: 'gym' },
  hoodie: { name: 'Hoodie of Giving Up', slot: 'chest', tier: 'shop', price: 10, desc: 'Soft. Defeated. Comfortable.', fx: { calm: 0.3, odds: { job: -0.04, date: -0.03 } } },
  sweater: { name: 'Mom’s Sweater', slot: 'chest', tier: 'find', price: 12, desc: 'It smells like a sermon.', fx: { hopeDay: 2, odds: { family: 0.08, date: -0.02 } } },
  vest: { name: 'Reflective Vest', slot: 'chest', tier: 'shop', price: 16, desc: 'Be seen. Be underpaid.', fx: { gigPay: 5 }, set: 'worker' },
  slacks: { name: 'Dress Slacks', slot: 'pants', tier: 'shop', price: 22, desc: 'Pleated, for reasons.', fx: { odds: { job: 0.04 }, stressDay: 1 }, set: 'office' },
  cargo: { name: 'Cargo Shorts', slot: 'pants', tier: 'shop', price: 12, desc: 'So many pockets. Nothing in them.', fx: { bag: 2 } },
  gym_shorts: { name: 'Gym Shorts', slot: 'pants', tier: 'shop', price: 14, desc: 'Short enough to be a lifestyle.', fx: { odds: { gym: 0.05 } }, set: 'gym' },
  pajamas: { name: 'Pajama Pants', slot: 'pants', tier: 'shop', price: 9, desc: 'Technically outside.', fx: { stressDay: -3, odds: { job: -0.03 } } },
  loafers: { name: 'Loafers', slot: 'feet', tier: 'shop', price: 24, desc: 'They click authoritatively.', fx: { odds: { job: 0.04 } }, set: 'office' },
  runners: { name: 'Running Shoes', slot: 'feet', tier: 'shop', price: 30, desc: 'You will not run in them.', fx: { odds: { gym: 0.05 }, stressDay: -1 }, set: 'gym' },
  boots: { name: 'Steel-Toe Boots', slot: 'feet', tier: 'shop', price: 32, desc: 'Protects your toes and your gig rating.', fx: { gigPay: 6 }, set: 'worker' },
  squeakers: { name: 'Squeaky Sneakers', slot: 'feet', tier: 'shop', price: 5, desc: 'They announce your arrival.', fx: { odds: { social: 0.04, date: -0.02 } } },
  lanyard: { name: 'Lanyard', slot: 'neck', tier: 'shop', price: 6, desc: 'Visible proof of employment.', fx: { odds: { job: 0.04 } } },
  tooth: { name: 'Lucky Tooth Necklace', slot: 'neck', tier: 'shop', price: 18, desc: 'Not yours.', fx: { shield: 0.15 } },
  pendant: { name: 'Pendant of Mild Confidence', slot: 'neck', tier: 'shop', price: 40, desc: 'Works about 60% of the time.', fx: { cha: 1 } },
  chain: { name: 'Chain of Easy Money', slot: 'neck', tier: 'sketchy', price: 30, desc: 'Free money. Terms apply daily.', fx: { moneyDay: 10, rentCut: -15 } },
  tin_ring: { name: 'Tin Ring of Optimism', slot: 'ring', tier: 'shop', price: 8, desc: 'Turns your finger green. And your outlook, a little.', fx: { hopeDay: 1 } },
  class_ring: { name: 'Class Ring', slot: 'ring', tier: 'shop', price: 20, desc: 'The peak of your life.', fx: { odds: { job: 0.03, skill: 0.04 } } },
  signet: { name: 'Signet of Spreadsheets', slot: 'ring', tier: 'shop', price: 35, desc: 'Seals documents. Nobody asked.', fx: { int: 1 } },
  promise_ring: { name: 'Promise Ring', slot: 'ring', tier: 'shop', price: 30, desc: 'Sparkly commitment issues.', fx: { odds: { date: 0.05, social: -0.02 } } },
  diamond: { name: 'Pawn Shop Diamond', slot: 'ring', tier: 'shop', price: 60, desc: 'Sparkles. Possibly glass.', fx: { moneyDay: 4, odds: { date: 0.03 } } },
  weighted_ring: { name: 'Weighted Ring', slot: 'ring', tier: 'shop', price: 15, desc: 'Heavy. Great for finger gains.', fx: { str: 1 } },
  hustle_ring: { name: 'Ring of Hustle', slot: 'ring', tier: 'sketchy', price: 30, desc: 'It whispers about grinding. It never sleeps.', fx: { odds: { biz: 0.1, job: 0.05 }, stressDay: 4, hopeDay: -2 } },
  energy: { name: 'Energy Drink', slot: 'use', tier: 'shop', price: 4, desc: '+1 action today. -8 Hope tomorrow.', use: { actions: 1, hopeNext: -8 } },
  noodles: { name: 'Instant Noodles', slot: 'use', tier: 'shop', price: 3, desc: '-15 Stress, +3 Hope. Sodium happens.', use: { s: -15, h: 3 } },
  scratcher: { name: 'Scratch Ticket', slot: 'use', tier: 'shop', price: 5, desc: '10% chance of $150. Otherwise a lesson.', use: { gamble: [0.1, 150] } },
  overdraft: { name: 'Overdraft Coupon', slot: 'use', tier: 'shop', price: 25, desc: 'Covers one missed rent. Used automatically.', auto: 'rent' },
  apology: { name: '2 AM Apology Text', slot: 'use', tier: 'shop', price: 6, desc: 'Re-rolls one failed date or friend attempt. Used automatically.', auto: 'reroll' },
  bnpl: { name: 'Pay Later Card', slot: 'use', tier: 'sketchy', price: 5, desc: 'Instant +$150. Your next rent bill is $80 higher.', use: { m: 150, rentNext: 80 } },
  crypto: { name: 'Crypto Course', slot: 'use', tier: 'sketchy', price: 40, desc: '-15 Hope now. Every day: 20% chance of +$100, 8% chance it all crashes to $0.', use: { h: -15, crypto: true } }
};

// Set bonuses: wear this many pieces of one set to get fx.
export const SETS = [
  { id: 'office', name: 'Business Casual', need: 3, fx: { odds: { job: 0.08 }, payPct: 0.2 } },
  { id: 'gym', name: 'Gym Rat', need: 3, fx: { odds: { gym: 0.08 }, str: 1 } },
  { id: 'worker', name: 'Honest Work', need: 3, fx: { gigPay: 8, calm: 0.2 } }
];

// Scavenging flavor.
export const SCAVENGE = {
  coins: ['Down the back of a bus seat:', 'Under a vending machine:', 'In a fountain you had no business reaching into:', 'A tip jar left unattended:'],
  junk: ['You find a single left glove and a lot of regret.', 'A box of mismatched cables. None of them fit anything.', 'Someone threw away a perfectly good Tuesday. Not for you.', 'It is just wet cardboard. It was always wet cardboard.'],
  mishap: ['A man guarding a dumpster yells at you in a language you almost understand.', 'You get your head stuck. A stranger helps. You both pretend it did not happen.', 'A raccoon wins the argument.', 'The dumpster lid closes. Slowly. On your ambition.']
};

// Ways to try each action. The first one is the plain version with no changes.
// odds: added to the win chance. cost: dollars up front. stress: added up front.
// risk: multiplies the Hope and Stress lost if it fails. scale: [skill, bonus per point].
export const APPROACHES = {
  job: [
    { label: 'Send it as is', desc: 'Hit send and pray.' },
    { label: 'Polish the résumé', desc: '$10 for “professional formatting.”', odds: 0.05, cost: 10 },
    { label: 'Exaggerate', desc: 'You “led” things. You mostly watched.', odds: 0.1, stress: 4, risk: 1.6 }
  ],
  date: [
    { label: 'Ask plainly', desc: 'Eye contact. Deep breath.' },
    { label: 'Grand gesture', desc: 'Flowers, a playlist, a small crowd.', odds: 0.1, cost: 20 },
    { label: '2 AM text', desc: 'Bold, free and probably a mistake.', odds: 0.05, stress: 3, risk: 1.5 }
  ],
  biz: [
    { label: 'Wing it', desc: 'A logo made in a hurry.' },
    { label: 'Invest $25', desc: 'A real website. And a real bill.', odds: 0.08, cost: 25 },
    { label: 'Go viral', desc: 'Post something unhinged.', odds: 0.07, stress: 5, risk: 1.8 }
  ],
  gym: [
    { label: 'Just show up', desc: 'Half the battle. The other half is the battle.' },
    { label: 'Hire a trainer', desc: '$15 to be yelled at professionally.', odds: 0.08, cost: 15 },
    { label: 'Max out', desc: 'Heavy weight. Light judgment.', odds: 0.07, stress: 5, risk: 1.6 }
  ],
  social: [
    { label: 'Say hi', desc: 'Two syllables. You have practiced.' },
    { label: 'Host something', desc: '$15 of snacks and a speech.', odds: 0.1, cost: 15, stress: 3 },
    { label: 'Play it safe', desc: 'Small talk about parking.', odds: -0.02, risk: 0.5 }
  ],
  skill: [
    { label: 'Read a bit', desc: 'A video at 1.5x speed.' },
    { label: 'Buy a course', desc: '$20 for a certificate of completion.', odds: 0.07, cost: 20 },
    { label: 'All-nighter', desc: 'Coffee, regret and flashcards.', odds: 0.06, stress: 6, risk: 1.3, scale: ['int', 0.03] }
  ],
  family: [
    { label: 'Just call', desc: 'She picks up on the first ring.' },
    { label: 'Visit with food', desc: '$10 of groceries as an apology in advance.', odds: 0.07, cost: 10 },
    { label: 'Talk about the weather', desc: 'Safe. Boring. Safe.', odds: -0.02, risk: 0.5 }
  ]
};
