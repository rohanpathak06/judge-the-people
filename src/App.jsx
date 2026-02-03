import { useState } from 'react'
import confetti from 'canvas-confetti'

// Roast data
const roastData = {
    student: {
        light: {
            excellent: [
                "okay we see you academic weapon 💅 go touch grass tho",
                "not you being the teacher's fave, slay bestie slay ✨",
                "it's giving valedictorian energy and honestly? we stan 💁‍♀️",
                "main character energy in every lecture fr fr 📚",
                "bestie is really out here collecting A's like infinity stones 🙌"
            ],
            good: [
                "giving honor roll but still knows how to party, respect 🎉",
                "it's giving 'I studied but also had a life' energy 💫",
                "solid B energy, you're doing great sweetie 🌸",
                "not the balanced lifestyle?? we love to see it 👏",
                "you're literally living the student dream rn bestie 🌙"
            ],
            average: [
                "it's giving 'C's get degrees' energy and honestly? valid 🎓",
                "passing is passing bestie, we don't gatekeep success here 💕",
                "you're average in the most iconic way possible ✨",
                "middle of the pack but main character energy regardless 🫶",
                "bestie said 'minimum effort maximum vibes' and I respect it 💅"
            ],
            struggling: [
                "aw bestie the struggle is real but so is your potential 🌱",
                "okay so grades aren't your thing, you have other superpowers 🦸",
                "it's giving 'grades don't define me' realness and facts 💛",
                "maybe try a study group? or just vibes. vibes work too 🤷‍♀️",
                "you're doing your best and that's what matters fr fr 🤗"
            ],
            failing: [
                "bestie... maybe we should talk about priorities? with love 💝",
                "it's giving 'academic redemption arc incoming' 🔄",
                "okay but imagine the comeback story though 📖✨",
                "your GPA said 'I need a vacation' but we can fix this 🛠️",
                "not the academic struggle bus but hey the view is nice 🚌"
            ]
        },
        hard: {
            excellent: [
                "okay nerd, congratulations on having no social life 💀",
                "bestie your GPA is immaculate but when's the last time you touched grass? asking for your vitamin D levels 🌱",
                "not you speedrunning burnout with those grades fr fr 😭",
                "academic weapon but at what cost? your mental health left the chat 📉",
                "we get it, you're smart. now go outside and make some friends 🙄"
            ],
            good: [
                "so you're smart but not THAT smart, interesting 🤔",
                "almost making the dean's list... almost. oop- 💀",
                "it's giving 'I peaked in high school' vibes ngl 📉",
                "the second place trophy energy is strong with this one 🥈",
                "bestie said 'good enough' and honestly... is it though? 💭"
            ],
            average: [
                "congrats on being the human equivalent of room temperature water 🚰",
                "your GPA is giving 'I exist' and nothing more 💀",
                "mid. that's it. that's the roast. absolutely mid. 😐",
                "not you collecting C's like they're pokémon cards 🃏",
                "bestie your grades are as memorable as oatmeal 🥣"
            ],
            struggling: [
                "bestie your GPA is on life support rn 🏥",
                "it's giving 'maybe college isn't for everyone' realness 📚",
                "your academic probation is probationing, oop- 💀",
                "the library exists and it's scared of you apparently 📖",
                "not the struggle grades omg, maybe try studying? revolutionary idea 🤯"
            ],
            failing: [
                "bestie your GPA is fighting for its LIFE rn, maybe hit the books instead of tiktok? 💀",
                "respectfully, what is happening here 😭 this is an intervention bestie",
                "your GPA has left the chat, the building, and the country 🏃‍♀️",
                "not the academic flop era... get it together bestie 🙏",
                "your grades are giving 'I've never seen a textbook' energy fr 📵"
            ]
        }
    },
    professional: {
        light: {
            excellent: [
                "not you actually adulting successfully, slay i guess 💼",
                "bestie said 'secure the bag' and literally did that ✨",
                "giving 'my parents are finally proud' energy 👨‍👩‍👧",
                "it's giving financial stability and honestly? jealous 🏦",
                "main character money, we love to see it 💵"
            ],
            good: [
                "comfortable salary era, you're doing it bestie 🌟",
                "it's giving 'I can afford guac at Chipotle' vibes 🥑",
                "solid income, solid vibes, solid human ✨",
                "you're literally living the middle class dream rn 🏠",
                "paying bills AND having fun money? we stan 💕"
            ],
            average: [
                "living that paycheck to paycheck life, very relatable bestie 💸",
                "it's giving 'I make it work' energy and that's iconic 🙌",
                "average salary but above average vibes always 🌈",
                "you're surviving capitalism and that's the real flex 💪",
                "making money to spend money, the circle of life 🔄"
            ],
            struggling: [
                "the hustle is real bestie, wishing you all the side quests 🎮",
                "it's giving 'growth potential' and we believe in you 🌱",
                "starting somewhere is better than starting nowhere 💫",
                "your salary glow up is coming I can feel it 📈",
                "bestie said 'humble beginnings' and we respect the grind 💪"
            ],
            entry: [
                "entry level salary with main character energy, we get it 🎬",
                "everyone starts somewhere bestie, your time is coming ⏰",
                "it's giving 'paying dues' era but the plot twist is coming 📖",
                "your potential is worth way more than this fr fr 💎",
                "starter salary energy, boss salary destiny ✨"
            ]
        },
        hard: {
            excellent: [
                "okay money bags, we get it, you have no personality but at least you're rich 💰",
                "bestie's bank account is full but are you happy? really? 🤔",
                "it's giving 'sold my soul for a paycheck' and honestly... maybe worth it 😈",
                "not you buying happiness with that salary oh wait- 💸",
                "corporate slave era is paying off I guess, congrats? 🎉"
            ],
            good: [
                "mid tier salary trying to live upper class lifestyle, we see you 👀",
                "it's giving 'fake it till you make it' except you're stuck in the faking part 🎭",
                "comfortable but not rich, ouch that's gotta hurt 💔",
                "almost successful but not quite, the participation trophy of salaries 🏆",
                "your bank account said 'we're doing okay' very loudly 📢"
            ],
            average: [
                "respectfully... have you considered a side hustle? your bank account is crying fr fr 😭",
                "average salary, average lifestyle, average... existence? 🤷",
                "it's giving 'I settled' and honey, that shows 📊",
                "median income with minimal income energy, oop- 💀",
                "you're literally the 'I survived' meme of salaries 🪦"
            ],
            struggling: [
                "bestie your salary needs CPR and maybe a whole new job 🚑",
                "it's giving 'I regret my life choices' realness 😔",
                "your paycheck is giving participation trophy vibes 🏅",
                "not the struggle salary when rent exists omg 🏠💀",
                "maybe update that LinkedIn bestie, respectfully 💼"
            ],
            entry: [
                "entry level salary at your big age? the economy really did you dirty 📉",
                "bestie said 'exposure and experience' but the bills say otherwise 💸",
                "your salary is giving unpaid intern that got a promotion 📋",
                "not the starter salary in this economy bestie nooo 😭",
                "it's giving 'I'm one emergency away from broke' fr fr 🆘"
            ]
        }
    }
}

// Wholesome messages
const wholesomeMessages = [
    "okay but fr fr, numbers don't define you bestie 💙",
    "plot twist: you're doing amazing sweetie, keep going! ✨",
    "your worth isn't your GPA/salary and that's on period 💯",
    "you're literally a whole human being with value beyond metrics 🌟",
    "reminder: you're enough exactly as you are rn 💕",
    "the universe didn't make a mistake when it made you bestie 🌙",
    "your journey is valid no matter what the numbers say ✨",
    "you're literally iconic and don't let anyone tell you otherwise 💅",
    "numbers are temporary, your impact is forever 🌈",
    "bestie you're doing better than you think, trust 🫶"
]

// Currency options
const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
    { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
]

// Helper function to get random item from array
const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)]

// Get GPA category
const getGpaCategory = (gpa) => {
    if (gpa >= 9.0) return 'excellent'
    if (gpa >= 7.5) return 'good'
    if (gpa >= 6.0) return 'average'
    if (gpa >= 4.0) return 'struggling'
    return 'failing'
}

// Get salary category (USD equivalent)
const getSalaryCategory = (salary, currency) => {
    // Rough conversion rates to USD for comparison
    const toUSD = {
        USD: 1,
        EUR: 1.1,
        GBP: 1.27,
        INR: 0.012,
        CAD: 0.74,
        AUD: 0.66,
        JPY: 0.0067,
    }

    const usdEquivalent = salary * (toUSD[currency] || 1)

    if (usdEquivalent >= 150000) return 'excellent'
    if (usdEquivalent >= 80000) return 'good'
    if (usdEquivalent >= 50000) return 'average'
    if (usdEquivalent >= 30000) return 'struggling'
    return 'entry'
}

// Trigger confetti
const triggerConfetti = () => {
    const duration = 3000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 }

    const randomInRange = (min, max) => Math.random() * (max - min) + min

    const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now()

        if (timeLeft <= 0) {
            return clearInterval(interval)
        }

        const particleCount = 50 * (timeLeft / duration)

        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#ff69b4', '#87ceeb', '#98fb98', '#dda0dd', '#f0e68c']
        })
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#ff69b4', '#87ceeb', '#98fb98', '#dda0dd', '#f0e68c']
        })
    }, 250)
}

function App() {
    const [screen, setScreen] = useState('landing')
    const [userType, setUserType] = useState(null) // 'student' or 'professional'
    const [roastMode, setRoastMode] = useState('light')
    const [inputValue, setInputValue] = useState('')
    const [currency, setCurrency] = useState('USD')
    const [currentRoast, setCurrentRoast] = useState('')
    const [showWholesome, setShowWholesome] = useState(false)
    const [wholesomeMessage, setWholesomeMessage] = useState('')

    const handleTypeSelect = (type) => {
        setUserType(type)
        setScreen('input')
    }

    const handleGetJudged = () => {
        let category
        if (userType === 'student') {
            const gpa = parseFloat(inputValue)
            if (isNaN(gpa) || gpa < 0 || gpa > 10) {
                alert('bestie please enter a valid GPA between 0.0 and 10.0 💀')
                return
            }
            category = getGpaCategory(gpa)
        } else {
            const salary = parseFloat(inputValue.replace(/,/g, ''))
            if (isNaN(salary) || salary < 0) {
                alert('bestie that salary doesn\'t look right 💀')
                return
            }
            category = getSalaryCategory(salary, currency)
        }

        const roasts = roastData[userType][roastMode][category]
        setCurrentRoast(getRandomItem(roasts))
        setShowWholesome(false)
        setScreen('judgment')
    }

    const handleShowWholesome = () => {
        setWholesomeMessage(getRandomItem(wholesomeMessages))
        setShowWholesome(true)
        triggerConfetti()
    }

    const handleReset = () => {
        setScreen('landing')
        setUserType(null)
        setRoastMode('light')
        setInputValue('')
        setCurrency('USD')
        setCurrentRoast('')
        setShowWholesome(false)
        setWholesomeMessage('')
    }

    const handleTryAgain = () => {
        setScreen('input')
        setInputValue('')
        setShowWholesome(false)
        setCurrentRoast('')
    }

    return (
        <div className="card animate-fadeInUp">
            {screen === 'landing' && (
                <div className="text-center">
                    <div className="text-5xl mb-4 animate-bounce-slow">✨</div>
                    <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--dark-text)' }}>
                        Reality Check Generator
                    </h1>
                    <p className="text-lg mb-8" style={{ color: 'var(--gray-text)' }}>
                        time for your reality check bestie ✨
                    </p>
                    <div className="type-buttons">
                        <button
                            className="btn btn-student"
                            onClick={() => handleTypeSelect('student')}
                        >
                            I'm a Student 📚
                        </button>
                        <button
                            className="btn btn-working"
                            onClick={() => handleTypeSelect('professional')}
                        >
                            I'm Working 💼
                        </button>
                    </div>
                </div>
            )}

            {screen === 'input' && (
                <div className="animate-fadeInUp">
                    <button
                        onClick={handleReset}
                        className="text-sm mb-4 cursor-pointer bg-transparent border-none"
                        style={{ color: 'var(--gray-text)' }}
                    >
                        ← back
                    </button>

                    <h2 className="text-xl font-bold mb-6 text-center" style={{ color: 'var(--dark-text)' }}>
                        {userType === 'student' ? 'drop that gpa bestie 📚' : 'what\'s the bag looking like? 💰'}
                    </h2>

                    {userType === 'student' ? (
                        <input
                            type="number"
                            step="0.1"
                            min="0"
                            max="10"
                            placeholder="enter your gpa (0.0 - 10.0)"
                            className="input-field mb-4"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                        />
                    ) : (
                        <>
                            <select
                                className="select-field mb-3"
                                value={currency}
                                onChange={(e) => setCurrency(e.target.value)}
                            >
                                {currencies.map(curr => (
                                    <option key={curr.code} value={curr.code}>
                                        {curr.symbol} {curr.name}
                                    </option>
                                ))}
                            </select>
                            <input
                                type="number"
                                min="0"
                                placeholder="annual salary"
                                className="input-field mb-4"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                            />
                        </>
                    )}

                    <p className="text-sm mb-3 text-center" style={{ color: 'var(--gray-text)' }}>
                        choose your roast level 🔥
                    </p>

                    <div className="roast-toggle">
                        <button
                            className={`roast-option light ${roastMode === 'light' ? 'active' : ''}`}
                            onClick={() => setRoastMode('light')}
                        >
                            Light Roast ☕
                        </button>
                        <button
                            className={`roast-option hard ${roastMode === 'hard' ? 'active' : ''}`}
                            onClick={() => setRoastMode('hard')}
                        >
                            Hard Roast 🔥
                        </button>
                    </div>

                    <button
                        className="btn btn-primary w-full"
                        onClick={handleGetJudged}
                    >
                        Get Judged 👀
                    </button>
                </div>
            )}

            {screen === 'judgment' && (
                <div className="animate-fadeInUp text-center">
                    {!showWholesome ? (
                        <>
                            <div className="text-4xl mb-4 animate-float">
                                {roastMode === 'hard' ? '💀' : '✨'}
                            </div>
                            <div className="speech-bubble">
                                <p className="text-lg font-medium" style={{ color: 'var(--dark-text)', lineHeight: 1.6 }}>
                                    {currentRoast}
                                </p>
                            </div>
                            <button
                                className="btn btn-surprise w-full animate-pulse-slow"
                                onClick={handleShowWholesome}
                            >
                                wait there's more... 👀
                            </button>
                        </>
                    ) : (
                        <>
                            <div className="text-4xl mb-4 animate-sparkle">💖</div>
                            <div className="wholesome-card">
                                <p className="text-lg font-medium" style={{ color: 'var(--dark-text)', lineHeight: 1.6 }}>
                                    {wholesomeMessage}
                                </p>
                            </div>
                            <div className="flex flex-col gap-3">
                                <button
                                    className="btn btn-again w-full"
                                    onClick={handleTryAgain}
                                >
                                    get roasted again? 🔄
                                </button>
                                <button
                                    className="btn btn-secondary w-full"
                                    onClick={handleReset}
                                >
                                    start over 🏠
                                </button>
                            </div>
                        </>
                    )}
                </div>
            )}
        </div>
    )
}

export default App
