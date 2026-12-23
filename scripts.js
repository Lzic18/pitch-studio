const templates = [
     {
        name: 'Trade in Pitch (Before Device)',
        description: `Get values from vodafone website trade in tool.`,
        fields: [
            { id: 'traddev', type: 'text', label: 'Trade in device' },
            { id: 'devval', type: 'text', label: 'Trade in value' },
            { id: 'newdev', type: 'text', label: 'Upgrade Device' },
            {
                id: 'bonustoggle',
                type: 'dropdown',
                label: 'Bonus',
                options: ['No bonus', 'With bonus'],
                valueMap: {
                    'No bonus': ' ',
                    'With bonus': 'You might be able to get a bonus of £'
                }
            },
            { id: 'bonus', type: 'text', label: 'Bonus Amount(£)' },
            { id: 'tradtotal', type: 'text', label: 'Total Trade in(£)' },
            { id: 'monthly', type: 'text', label: 'Monthly Value(£)' }

        ],
        baseText: `Whilst I am getting you a pitch for your device, I just want to make you aware your current [traddev] could be worth up to £[devval] when traded in. Since you are looking to purchase the [newdev]. [bonustoggle] [bonus] That's £[tradtotal] in total which works out to £[monthly] off your sim plan per month for 24 months.
Should I talk you through how to get a code?`
    },
    {
        name: 'Device Pitch',
        description: 'Evo Plans',
        fields: [
            { id: 'deviceModel', type: 'text', label: 'Device Model' },
            { id: 'storageSize', type: 'dropdown', label: 'Storage Size', options: ['128GB', '256GB', '512GB', '1TB', '2TB', '64GB'] },
            { id: 'deviceData', type: 'text', label: 'Total Data(GB)' },
            { id: 'totalMonthly', type: 'text', label: 'Total Cost(£)' },
            { id: 'upfrontCost', type: 'text', label: 'Upfront Cost(£)' },
            { id: 'deviceCost', type: 'text', label: 'Device Cost(£)' },
            { id: 'loanLength', type: 'dropdown', label: 'Loan Length', options: ['36 months', '24 months', '48 months'] },
            { id: 'airtimeCost', type: 'text', label: 'Airtime Cost(£)' },
            { id: 'Roaming', type: 'dropdown', label: 'Roaming', options: ['', 'EU Roaming', 'Global Roaming'] },
            { id: 'Ent', type: 'dropdown', label: 'Entertainment', options: ['', 'Entertainment'] }

        ],
        baseText: `We can do the [deviceModel] [storageSize]
Unlimited calls, texts and [deviceData]GB data [Roaming] [Ent]
Total cost = £[totalMonthly] per month
There is an upfront cost of £[upfrontCost] plus a £6.99 delivery fee
The direct debit will be split into 2 with your device being £[deviceCost] per month over a [loanLength] loan agreement and the airtime plan being £[airtimeCost] per month on a 24-month contract  

Should we get this ordered for you?
`
    },
    {
        name: 'Accessories Pitches',
        description: `Accessories Pitches`,
        fields: [
            {
                id: 'accpitch',
                type: 'dropdown',
                label: 'Accessories',
                options: ['Plug pitch (Newer than iPhone 15)', 'Plug Pitch (Older than iPhone 15)', 'Case/Screen Protector £22', 'Powerbank £20'],
                valueMap: {
                    'Plug pitch (Newer than iPhone 15)': `This device does not come with a plug! It's a USB C connection too - for just £20 you can get a Belkin super fast charging plug with your new phone! Super fast charging  getting your phone from 0-50% in just 24 minutes.  Shall we get this added so you are set when the phone arrives?`,
                    'Plug Pitch (Older than iPhone 15)': `Before we proceed the phones don't come with a plug in the box anymore. I see you are on an older apple model and an  old Apple USB plug will not be compatible with the new type c port and cable included in the box. What we can do is  add the Belkin 30W plug for just £20 which we will add to the next bill so you can be confident you'll be able to charge your phone as soon as you have it. Shall we get this added for you?`,
                    'Case/Screen Protector £22': `As we move on in terms I have just found a bundle deal with your phone were I can add a case and screen protector for only £22 which we can add to your upfront, shall we get these added so you're protected as soon as you open the box?`,
                    'Powerbank £20': `As we move on in terms, I have just found a powerbank deal, which is perfect to keep your battery topped up throughout the day! We have the Belkin 20k PowerBank for just £20! Shall we get this added so you're never left without charge?`
                }
            }
        ],
        baseText: `[accpitch]`
    },
    {
        name: 'Watch Pitch(After Credit)',
        description: 'After credit watch pitch',
        fields: [
            { id: 'linecountcredit', type: 'text', label: 'Lines Passed' },
            { id: 'creditdevice', type: 'text', label: 'Upgrade Device' },
            { id: 'totalpricecredit', type: 'text', label: 'Watch Price(£)' },

        ],
        baseText: `Your credit check is complete and you have passed for [linecountcredit] lines! As you are a valued customer and taking out the [creditdevice] we can do a watch to pair with this for only £[totalpricecredit] monthly. Would you like to know more about this at the end of this phone upgrade?`
    },
    {
        name: 'Broadband Pitch',
        description: 'Full Fibre plans — enter a monthly price for each speed.',
        fields: [
            { id: 'hbb150Price', type: 'text', label: 'Full Fibre 150Mbps — monthly price (£)' },
            { id: 'hbb500Price', type: 'text', label: 'Full Fibre 500Mbps — monthly price (£)' },
            { id: 'hbb910Price', type: 'text', label: 'Full Fibre 910Mbps — monthly price (£)' }
        ],
        baseText: `Amazing news! I’ve checked your address and you’re eligible for our lightning-fast Full Fibre broadband. Here are the exclusive options I can offer you today:

Full Fibre 150Mbps — perfect for everyday browsing, streaming & working from home — just £[hbb150Price] per month

Full Fibre 500Mbps — ideal for busy households, gaming & multiple devices connected at once — just £[hbb500Price] per month

Full Fibre 910Mbps — our ultimate speeds for seamless 4K streaming, gaming & the best overall experience — just £[hbb910Price] per month

Which package sounds like the best fit for your home today?`
    },
    {
        name: 'Watch Pitch(Evo)',
        description: `EVO Watch Pitch`,
        fields: [
            { id: 'watchdevice', type: 'text', label: 'Watch Model' },
            { id: 'watchprice', type: 'text', label: 'Total Cost(£)' },
            { id: 'upfrontammount', type: 'text', label: 'Upfront Cost(£)' },
            { id: 'watchmonthly', type: 'text', label: 'Device Cost(£)' },
            { id: 'monthlyterm', type: 'dropdown', label: 'Loan Length', options: ['36 monthly payments', '24 monthly payments'] },
            { id: 'watchairtime', type: 'text', label: 'Airtime Cost(£)' }

        ],
        baseText: `We can do the [watchdevice] for only £[watchprice] per month with £[upfrontammount] upfront!

This is [monthlyterm] of £[watchmonthly] for the device loan and 24 monthly payments of £[watchairtime] for the connectivity.

How does this sound?`
    },
    {
        name: 'Tablet Pitch(Evo)',
        description: 'Evo Plans',
        fields: [
            { id: 'evodeviceModel', type: 'text', label: 'Device Model' },
            { id: 'evostorageSize', type: 'dropdown', label: 'Storage Size', options: ['128GB', '256GB', '512GB', '1TB', '2TB', '64GB'] },
            { id: 'evodeviceData', type: 'text', label: 'Total Data(GB)' },
            { id: 'evototalMonthly', type: 'text', label: 'Total Cost(£)' },
            { id: 'evoupfrontCost', type: 'text', label: 'Upfront Cost(£)' },
            { id: 'evodeviceCost', type: 'text', label: 'Device Cost(£)' },
            { id: 'evoloanLength', type: 'dropdown', label: 'Loan Length', options: ['48 months', '36 months', '24 months'] },
            { id: 'evoairtimeCost', type: 'text', label: 'Airtime Cost(£)' },
            { id: 'evoRoaming', type: 'dropdown', label: 'Roaming', options: ['', 'EU Roaming', 'Global Roaming'] }

        ],
        baseText: `We can do the [evodeviceModel] [evostorageSize]
Including [evodeviceData]GB data [evoRoaming]
Total cost = £[evototalMonthly] per month
There is an upfront cost of £[evoupfrontCost] plus a £6.99 delivery fee
The direct debit will be split into 2 with your device being £[evodeviceCost] per month over a [evoloanLength] loan agreement and the airtime plan being £[evoairtimeCost] per month on a 24-month contract  
`
    },
    {
        name: 'Discount Term',
        description: `Sim Only Discount Term (Missing from basics terms.)`,
        fields: [
            { id: 'ammount12', type: 'text', label: 'Discount £ or %' },
            { id: 'discounttime', type: 'text', label: 'Discount Duration' },
            { id: 'afterdiscount', type: 'text', label: 'Price after discount' }

        ],
        baseText: `You will receive a discount of [ammount12] for [discounttime]

Your full monthly cost including your discount will be £[afterdiscount] Inc. VAT

We are not able to apply any further discounts to a plan that is already discounted.`
    },
    {
        name: 'Objection Handles',
        description: `objection handles`,
        fields: [
            {
                id: 'objhand',
                type: 'dropdown',
                label: 'Objections',
                options: ['We have loads of plugs. (Accessory Objection)', 'I want to keep it as a spare. (Trade-In Objection)'],
                valueMap: {
                    'We have loads of plugs. (Accessory Objection)': 'I see you are on an [objdevice], so can you confirm you have a USBC plug as this will be the only plug that will work with the type of cable you will get and I would hate to know that you wouldn’t be able to charge your phone!',
                    'I want to keep it as a spare. (Trade-In Objection)': 'This is completely your choice  but we have our experts in store and on chats if you do run into any issues with your phone and if you traded in you can save up to £[objprice] monthly on your airtime, would the discount be more beneficial for you than keeping it in a draw?'
                }
            },
            { id: 'objdevice', type: 'text', label: 'Old Device(Accessory Objection)' },
            { id: 'objprice', type: 'text', label: 'Monthly(Trade-In Objection)(£)' }

        ],
        baseText: `[objhand]`
    },
    {
        name: 'Useful Links (Forms)',
        description: `Sim Only Discount Term (Missing from basics terms.)`,
        fields: [
            {
                id: 'formlink',
                type: 'dropdown',
                label: 'Useful links',
                options: ['PAYG to PAYM', 'Security Reset(PIN)', 'HBB Equipment Return Form', 'Trade in link', 'CityFibre Checker', 'OpenReach Checker', 'Open Order Cancellation', 'Pro Rata Calculator', 'Scio', 'Livechat', 'Ofcom Network Checker'],
                valueMap: {
                    'PAYG to PAYM': 'https://www.vodafone.co.uk/payg-to-paym-form/',
                    'Security Reset(PIN)': 'https://www.vodafone.co.uk/securityreset/',
                    'HBB Equipment Return Form': 'https://oneknowledge.internal.vodafone.com/iforms/equipment-return',
                    'Trade in link': 'https://www.vodafone.co.uk/mobile/vodafone-trade-in',
                    'CityFibre Checker': 'https://cityfibre.com/homes/installation',
                    'OpenReach Checker': 'https://www.openreach.com/fibre-checker/my-products',
                    'Open Order Cancellation': 'https://oneknowledge.vfl.vodafone/iforms/stuck-order-form',
                    'Pro Rata Calculator': 'https://oneknowledge.vfl.vodafone/calculators/pro-rata-calculator',
                    'Livechat': 'https://oneknowledge.internal.vodafone.com/ukintranet/chat-support/',
                    'Scio': 'https://aurorakm.vfl.vodafone/GTConnect/UnifiedAcceptor/FrameworkDesktop.Main',
                    'Ofcom Network Checker': 'https://www.ofcom.org.uk/phones-and-broadband/coverage-and-speeds/ofcom-checker'
                }
            },
        ],
        baseText: `[formlink]`
    },
    {
        name: 'Warning Messages(Are we connected)',
        description: 'Copy this message to keep the chat connected.',
        fields: [],
        baseText: "Please can you pop a message in the chat to keep this connected, if I do not get a response in 7 minutes this chat will automatically close"
    },
    {
        name: 'Comm Tool',
        description: `Expanded comm tool`,
        fields: [
            { id: 'vul', type: 'dropdown', label: 'Vulnerability completed?', options: ['No', 'Yes'] },
            { id: 'cname', type: 'text', label: 'Customer Name' },
            { id: 'csec', type: 'dropdown', label: 'DPA', options: ['N/A', 'High Risk', 'OTAC', 'PIN', 'Memorable Word'] },
            { id: 'creason', type: 'text', label: 'What has the customer come on for?' },
            { id: 'discussed', type: 'text', label: 'What was discussed in the chat?  ( detailed )' },
            { id: 'anychanges', type: 'dropdown', label: 'Any changes made on the account?', options: ['No', 'Yes'] },
            { id: 'transferq', type: 'dropdown', label: 'Did you transfer the call or did the cx leave with  no further questions?', options: ['No', 'Yes'] },
            { id: 'team', type: 'text', label: 'what team did you transfer to and why' }
        ],
        baseText: `1.) Vulnerable Customer script completed today [Yes / No]
[vul]
2.) Who was the caller?
[cname]
3.) Passed/failed DPA checks
[csec]
4.) What has the customer come on for?
[creason]
5.) What was discussed in the chat?  ( detailed )
[discussed]
6.) Any changes made on the account?
[anychanges]
7.)  Did you transfer the call or did the cx leave with no further questions?
[transferq]
8.) what team did you transfer to and why?
[team]
`
    }
];


templates.push({
  "name": "Pricing schedule",
  "description": "Enter each amount in pounds, including VAT. The schedule updates as you type.",
  "fields": [
    {
      "id": "scheduleCurrentPrice",
      "type": "text",
      "label": "Current price (£, incl. VAT)"
    },
    {
      "id": "scheduleApril2027",
      "type": "text",
      "label": "From 1 Apr 2027 – annual price increase (£)"
    },
    {
      "id": "scheduleApril2028",
      "type": "text",
      "label": "From 1 Apr 2028 – annual price increase (£)"
    }
  ],
  "baseText": "Pricing schedule\n\nIncl. VAT\nCurrent price:\n£[scheduleCurrentPrice]\n\nFrom 1 Apr 2027\nAnnual price increase\n£[scheduleApril2027]\n\nFrom 1 Apr 2028\nAnnual price increase\n£[scheduleApril2028]"
});

// Seasonal offers — choose a deal and enter current prices.
templates.unshift({
    "name": "Christmas deals",
    "description": "Choose a pitch, enter the monthly and upfront prices, then copy your message.",
    "fields": [
        {
            "id": "blackFridayTablet",
            "type": "dropdown",
            "label": "Select Christmas deal",
            "options": [
                "Apple iPad (A16) 11-inch – 128GB",
                "Samsung Galaxy Tab A11+",
                "Apple Watch Series 12 42mm – After credit check",
                "Apple Watch Series 12 42mm – End of chat",
                "Samsung Galaxy Watch9 4G 44mm – After credit check",
                "Samsung Galaxy Watch9 4G 44mm – End of chat",
                "Samsung Galaxy Watch8 Classic 4G 46mm – After credit check",
                "Samsung Galaxy Watch8 Classic 4G 46mm – End of chat"
            ],
            "valueMap": {
                "Apple iPad (A16) 11-inch – 128GB": "Just before we finish up, I wanted to make you aware of a fantastic offer on the Apple iPad (A16) 11-inch!\n\nPowered by Apple's fast A16 chip, this iPad is perfect for streaming, browsing, gaming, video calls or getting things done on the go!\n\n- Brilliant 11-inch display, ideal for watching your favourite shows and videos.\n- Superfast A16 chip for smooth everyday performance.\n- 128GB storage for your apps, photos, games and videos.\n- 2-year warranty included at no extra cost!\n\nYou can get all of this for just £[christmasMonthlyPrice] per month with £[christmasUpfrontPrice] upfront, including a 1GB data plan!\n\nWould this be something you'd be interested in adding to your account today?\n\nOffer details: 48-month tablet plan and 24-month 1GB data plan.",
                "Apple Watch Series 12 42mm – After credit check": "Great news, your credit check has been completed successfully!\n\nI also wanted to make you aware of a fantastic offer on the Apple Watch Series 12 42mm (GPS + Cellular), the perfect companion to pair with your new device!\n\n- Make calls, send messages and stay connected without your phone nearby.\n- Advanced health monitoring and fitness tracking.\n- Stylish design with a premium display.\n- Cellular connectivity to stay connected on the go.\n\nYou can get all of this for just £[christmasMonthlyPrice] per month with £[christmasUpfrontPrice] upfront!\n\nWould you be interested in exploring this offer further once we've completed your upgrade?\n\nOffer details: 36-month watch plan and 24-month connectivity plan. Cellular features require a compatible iPhone and eligible plan; watch eligibility or a separate credit check may apply.",
                "Apple Watch Series 12 42mm – End of chat": "Just before we finish up, I wanted to make you aware of another fantastic offer we currently have on the Apple Watch Series 12 42mm (GPS + Cellular)!\n\nThis smartwatch is the perfect addition to your iPhone, allowing you to make calls, send messages, monitor your health and track your fitness, all directly from your wrist!\n\n- Advanced health monitoring and fitness tracking.\n- Cellular connectivity to stay connected without your phone nearby.\n- Stylish aluminium design with a comfortable fit.\n- Track workouts, daily activity and receive notifications on the go.\n\nYou can get all of this for just £[christmasMonthlyPrice] per month with £[christmasUpfrontPrice] upfront!\n\nWould this be something you'd be interested in adding to your account today?\n\nOffer details: 36-month watch plan and 24-month connectivity plan. Cellular features require a compatible iPhone and eligible plan; watch eligibility or a separate credit check may apply.",
                "Samsung Galaxy Tab A11+": "Just before we finish up, I wanted to make you aware of a fantastic tablet offer we currently have on the Samsung Galaxy Tab A11+!\n\nThis tablet is perfect for streaming your favourite shows, browsing the internet, gaming, video calls or keeping the family entertained!\n\n- 11-inch WUXGA display for crisp, clear picture quality when watching videos or playing games.\n- Powerful 7,040mAh battery designed to keep you entertained throughout the day.\n- 128GB storage for your favourite apps, photos, videos and games.\n- Smooth multitasking, making it ideal for everyday use, whether at home or on the go.\n- 2-year warranty included at no extra cost!\n\nYou can get all of this for just £[christmasMonthlyPrice] per month with £[christmasUpfrontPrice] upfront, including a 1GB data plan!\n\nWould this be something you'd be interested in adding to your account today?\n\nOffer details: 36-month tablet plan and 24-month 1GB data plan.",
                "Samsung Galaxy Watch9 4G 44mm – After credit check": "Great news, your credit check has been completed successfully!\n\nI also wanted to make you aware of a fantastic offer on the Samsung Galaxy Watch9 4G 44mm, a great companion to pair with your new device!\n\n- Keep calls, messages and notifications close to hand.\n- Track your everyday activity and workouts.\n- A 44mm watch design for everyday wear.\n- Built-in 4G connectivity to help you stay connected on the go.\n\nYou can get all of this for just £[christmasMonthlyPrice] per month with £[christmasUpfrontPrice] upfront!\n\nWould you be interested in exploring this offer further once we've completed your upgrade?\n\nOffer details: 36-month device plan and 24-month connectivity plan. Cellular features require a compatible phone and eligible service; watch eligibility or a separate credit check may apply.",
                "Samsung Galaxy Watch9 4G 44mm – End of chat": "Just before we finish up, I wanted to make you aware of a fantastic offer we currently have on the Samsung Galaxy Watch9 4G 44mm!\n\nThis smartwatch is a great way to keep connected and track your daily activity, all from your wrist!\n\n- Keep calls, messages and notifications close to hand.\n- Track your everyday activity and workouts.\n- A 44mm watch design for everyday wear.\n- Built-in 4G connectivity to help you stay connected on the go.\n\nYou can get all of this for just £[christmasMonthlyPrice] per month with £[christmasUpfrontPrice] upfront!\n\nWould this be something you'd be interested in adding to your account today?\n\nOffer details: 36-month device plan and 24-month connectivity plan. Cellular features require a compatible phone and eligible service; watch eligibility or a separate credit check may apply.",
                "Samsung Galaxy Watch8 Classic 4G 46mm – After credit check": "Great news, your credit check has been completed successfully!\n\nI also wanted to make you aware of a fantastic offer on the Samsung Galaxy Watch8 Classic 4G 46mm, a great companion to pair with your new device!\n\n- Keep calls, messages and notifications close to hand.\n- Track your everyday activity and workouts.\n- A classic 46mm watch design.\n- Built-in 4G connectivity to help you stay connected on the go.\n\nYou can get all of this for just £[christmasMonthlyPrice] per month with £[christmasUpfrontPrice] upfront!\n\nWould you be interested in exploring this offer further once we've completed your upgrade?\n\nOffer details: 36-month device plan and 24-month connectivity plan. Cellular features require a compatible phone and eligible service; watch eligibility or a separate credit check may apply.",
                "Samsung Galaxy Watch8 Classic 4G 46mm – End of chat": "Just before we finish up, I wanted to make you aware of a fantastic offer we currently have on the Samsung Galaxy Watch8 Classic 4G 46mm!\n\nThis smartwatch is a great way to keep connected and track your daily activity, all from your wrist!\n\n- Keep calls, messages and notifications close to hand.\n- Track your everyday activity and workouts.\n- A classic 46mm watch design.\n- Built-in 4G connectivity to help you stay connected on the go.\n\nYou can get all of this for just £[christmasMonthlyPrice] per month with £[christmasUpfrontPrice] upfront!\n\nWould this be something you'd be interested in adding to your account today?\n\nOffer details: 36-month device plan and 24-month connectivity plan. Cellular features require a compatible phone and eligible service; watch eligibility or a separate credit check may apply."
            }
        },
        {
            "id": "christmasMonthlyPrice",
            "type": "text",
            "label": "Monthly price (£)"
        },
        {
            "id": "christmasUpfrontPrice",
            "type": "text",
            "label": "Upfront cost (£) – enter 0 if none"
        }
    ],
    "baseText": "[blackFridayTablet]"
});

const christmasPriceDrafts = {};
function christmasPriceKey(option) {
    return option.replace(/ – (After credit check|End of chat)$/, '');
}
function setupChristmasPrices() {
    const choice = document.getElementById('blackFridayTablet');
    const ids = ['christmasMonthlyPrice', 'christmasUpfrontPrice'];
    let activeKey = christmasPriceKey(choice.value);
    const restore = () => ids.forEach(id => {
        document.getElementById(id).value = christmasPriceDrafts[activeKey]?.[id] || '';
    });
    ids.forEach(id => {
        const input = document.getElementById(id);
        input.type = 'number';
        input.min = '0';
        input.step = '0.01';
        input.required = true;
        input.inputMode = 'decimal';
        input.placeholder = id === 'christmasMonthlyPrice' ? 'Enter monthly price' : 'Enter upfront cost';
        input.addEventListener('input', () => {
            christmasPriceDrafts[activeKey] = Object.fromEntries(ids.map(key => [key, document.getElementById(key).value]));
        });
    });
    choice.addEventListener('change', () => {
        activeKey = christmasPriceKey(choice.value);
        restore();
        updatePreview();
    });
    restore();
}
function buildChristmasPitch() {
    const choice = document.getElementById('blackFridayTablet').value;
    const field = currentTemplate.fields.find(field => field.id === 'blackFridayTablet');
    let message = field.valueMap[choice] || '';
    for (const [id, label] of [['christmasMonthlyPrice', 'MONTHLY PRICE'], ['christmasUpfrontPrice', 'UPFRONT COST']]) {
        const input = document.getElementById(id);
        const value = input.value.trim();
        message = message.split('[' + id + ']').join(value && input.validity.valid ? Number(value).toFixed(2) : '[' + label + ']');
    }
    return message;
}

// SIM-only upgrade generator.
templates.splice(templates.findIndex(template => template.name === 'Device Pitch') + 1, 0, {
    name: 'SIMO Pitch',
    description: 'Choose a pitch and enter the SIM-only offer details. The message updates as you type.',
    fields: [
        { id: 'simoPitchStyle', type: 'dropdown', label: 'Pitch option', options: ['Standard upgrade', 'Original pitch', 'SuperMobile'] },
        { id: 'simoData', type: 'text', label: 'Data allowance' },
        { id: 'simoPrice', type: 'text', label: 'Monthly price (£)' },
        { id: 'simoRoaming', type: 'dropdown', label: 'Roaming benefits', options: ['No inclusive roaming', 'EU Roaming', 'Global Roaming'] },
        { id: 'simoSpeed', type: 'dropdown', label: 'Download speeds', options: ['100Mbps', 'Uncapped speeds'] }
    ],
    baseText: ''
});

function buildSimoPitch() {
    const data = document.getElementById('simoData').value.trim();
    const price = document.getElementById('simoPrice').value.trim().replace(/^£\s*/, '');
    const roaming = document.getElementById('simoRoaming').value;
    const speed = document.getElementById('simoSpeed');
    const inclusive = roaming !== 'No inclusive roaming';
    const superMobile = document.getElementById('simoPitchStyle')?.value === 'SuperMobile';
    const uncapped = inclusive || superMobile;
    if (uncapped && !speed.disabled) {
        speed.dataset.previousSpeed = speed.value;
        speed.value = 'Uncapped speeds';
    } else if (!uncapped && speed.disabled) {
        speed.value = speed.dataset.previousSpeed || '100Mbps';
    }
    speed.disabled = uncapped;
    const hint = document.getElementById('simoSpeedHint');
    if (hint) {
        hint.hidden = !uncapped;
        hint.textContent = superMobile ? 'Uncapped speeds included with SuperMobile.' : 'Uncapped speeds automatically applied with roaming.';
    }
    const allowance = !data ? '[DATA]' : /^\d+(?:\.\d+)?$/.test(data) ? data + 'GB' : /^unlimited$/i.test(data) ? 'Unlimited' : data;
    if (superMobile) {
        const roamingBenefits = {
            'No inclusive roaming': 'No inclusive roaming',
            'EU Roaming': 'Inclusive EU roaming in the destinations covered by your plan, subject to fair usage.',
            'Global Roaming': 'Inclusive global roaming in the destinations covered by your plan, subject to fair usage.'
        };
        return [
            'Having reviewed your account, I can offer you an upgrade to our all-new Vodafone SuperMobile plan, giving you access to our fastest and most reliable mobile experience.',
            '',
            'Here’s what you’ll benefit from:',
            '',
            '• ' + (/^unlimited$/i.test(allowance) ? 'Unlimited mobile data' : allowance + ' of mobile data'),
            '• Unlimited calls and texts',
            '• Uncapped download speeds',
            '• ' + roamingBenefits[roaming],
            '',
            'All of this for just £' + (price || '[PRICE]') + ' per month!',
            '',
            "With SuperMobile, you'll benefit from 5G+ FastTrack, giving your data priority in busy areas and offering up to 4x faster speeds on compatible devices where available. You'll also enjoy a 15Mbps minimum speed guarantee on 5G+ FastTrack, subject to terms, alongside built-in Secure Net Mobile protection for added peace of mind.",
            '',
            'May I ask your thoughts on this?'
        ].join('\n');
    }
    if (document.getElementById('simoPitchStyle')?.value === 'Standard upgrade') {
        const lines = [
            "I've had a look at the options available and found a SIM-only upgrade that could be a great fit for you.",
            '',
            '• ' + (/^unlimited$/i.test(allowance) ? 'Unlimited data' : allowance + ' of data'),
            '• Unlimited minutes and texts',
            '• ' + (speed.value === 'Uncapped speeds' ? 'Uncapped download speeds' : 'Download speeds of up to 100Mbps')
        ];
        if (roaming === 'EU Roaming') lines.push('• Inclusive EU roaming in the destinations covered by your plan, subject to fair usage.');
        if (roaming === 'Global Roaming') lines.push('• Inclusive global roaming in the destinations covered by your plan, subject to fair usage.');
        lines.push(
            '',
            'All of this for just £' + (price || '[PRICE]') + ' per month.',
            '',
            'You can keep your current phone and number while updating your plan to suit what you need.',
            '',
            'How does that sound? Would you like me to go ahead with this for you?'
        );
        return lines.join('\n');
    }
    const lines = [
        "Having looked into your account, I've managed to secure a fantastic upgrade offer exclusively for you today!",
        '',
        '• ' + allowance + ' of data',
        '• ' + (speed.value === 'Uncapped speeds' ? 'Uncapped download speeds' : 'Download speeds of up to 100Mbps'),
        '• Unlimited minutes and texts'
    ];
    if (roaming === 'EU Roaming') lines.push('• Inclusive EU Roaming – use your UK allowances across 52 European destinations at no extra roaming cost, subject to fair usage.');
    if (roaming === 'Global Roaming') lines.push('• Inclusive Global Roaming – stay connected in included destinations worldwide using your UK allowances at no extra roaming cost, subject to fair usage.');
    lines.push('', 'All of this for just £' + (price || '[PRICE]') + ' per month!', '', 'May I ask your thoughts on this?');
    return lines.join('\n');
}

const devicePitchOptions = [templates.find(template => template.name === 'Device Pitch'), {
  "name": "Device Pitch",
  "description": "Full offer breakdown — fill in the details and copy your pitch.",
  "fields": [
    {
      "id": "deviceModel",
      "type": "text",
      "label": "Device"
    },
    {
      "id": "storageSize",
      "type": "dropdown",
      "label": "Storage",
      "options": [
        "128GB",
        "256GB",
        "512GB",
        "1TB",
        "2TB",
        "64GB"
      ]
    },
    {
      "id": "deviceData",
      "type": "text",
      "label": "Data allowance (GB per month)"
    },
    {
      "id": "loanLength",
      "type": "dropdown",
      "label": "Device loan length",
      "options": [
        "36 months",
        "24 months",
        "48 months"
      ]
    },
    {
      "id": "upfrontCost",
      "type": "text",
      "label": "Upfront cost (£)"
    },
    {
      "id": "deviceCost",
      "type": "text",
      "label": "Monthly device cost (£)"
    },
    {
      "id": "airtimeCost",
      "type": "text",
      "label": "Monthly data plan (£)"
    },
    {
      "id": "totalMonthly",
      "type": "text",
      "label": "Total monthly cost (£)"
    },
    {
      "id": "deviceExtraBenefits",
      "type": "dropdown",
      "label": "Additional benefits",
      "options": ["", "EU roaming", "Global roaming", "Entertainment"],
      "emptyLabel": "None"
    }
  ],
  "baseText": "Great news! I’ve found a fantastic deal on a new device for you!\n\nHere’s a full breakdown of what I can offer you today!\n\nDevice: [deviceModel]\n\nStorage: [storageSize]\n\nData Allowance: [deviceData]GB per month\n\nDevice Loan Length: [loanLength]\n\nUpfront Cost: £[upfrontCost] + £6.99 delivery fee\n\nMonthly Device Cost: £[deviceCost]\n\nMonthly Data Plan: £[airtimeCost]\n\nTotal Monthly Cost: £[totalMonthly]\n\nAdditional Benefits: [deviceExtraBenefits]\n\nWith this deal, you’ll be getting a fantastic new device alongside a data plan that suits your needs, giving you great value and flexibility!\n\nHow does this offer sound to you? Would you be happy to go ahead with this today?"
}];
const devicePitchDrafts = {};
let currentTemplate = null;

const sidebar = document.querySelector('.sidebar');
const pitchForm = document.getElementById('pitch-form');
const templateTitle = document.getElementById('template-title');
const templateDescription = document.getElementById('template-description');
const copyButton = document.getElementById('copy-button');
const preview = document.getElementById('preview');

// Build a single unified sidebar list combining the normal flat-form
// templates with the branching (Yes/No conversation tree) pitches.
// Order is manual. Flat templates appear in the order they're defined in
// the `templates` array (above). Each branching pitch is placed using its
// `insertAfter` property (set in branch-pitches.js) — give it the exact
// `name` of the flat or branch pitch it should appear directly after, or
// leave `insertAfter` unset / use 'START' to place it at the very top.
// Any branch pitch with no match (or no `insertAfter`) is appended at the end.
const sidebarEntries = templates.map(template => ({ name: template.name, kind: 'flat', template }));

if (typeof branchPitches !== 'undefined') {
    branchPitches.forEach(branchTemplate => {
        const entry = { name: branchTemplate.name, kind: 'branch', template: branchTemplate };
        const anchor = branchTemplate.insertAfter;

        if (anchor === 'START') {
            sidebarEntries.unshift(entry);
            return;
        }

        const anchorIndex = anchor ? sidebarEntries.findIndex(e => e.name === anchor) : -1;
        if (anchorIndex !== -1) {
            sidebarEntries.splice(anchorIndex + 1, 0, entry);
        } else {
            sidebarEntries.push(entry);
        }
    });
}

sidebarEntries.forEach(entry => {
    const link = document.createElement('a');
    link.textContent = entry.name;
    link.href = '#';

    if (entry.kind === 'flat') {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            currentTemplate = entry.template;
            renderTemplate(entry.template);
        });
    } else {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            currentTemplate = null; // not a flat template
            document.getElementById('welcome-content').style.display = 'none';
            document.getElementById('knowledge-base-section').style.display = 'none';
            document.getElementById('template-content').style.display = 'none';
            document.getElementById('branch-content').style.display = 'block';
            window.BranchEngine.render(entry.template);
        });
    }

    sidebar.appendChild(link);
});

function renderTemplate(template) {
    if (!template) return;
    currentTemplate = template;

    document.getElementById('welcome-content').style.display = 'none';
    document.getElementById('knowledge-base-section').style.display = 'none';
    document.getElementById('branch-content').style.display = 'none';
    document.getElementById('template-content').style.display = 'block';

    templateTitle.textContent = template.name;
    templateDescription.textContent = template.description;
    pitchForm.innerHTML = '';

    templateTitle.textContent = template.name;
    templateDescription.textContent = template.description;
    pitchForm.innerHTML = '';

    if (template.name === 'Device Pitch') {
        const group = document.createElement('div');
        group.className = 'pitch-field';
        group.style.gridColumn = '1 / -1';
        const label = document.createElement('label');
        label.htmlFor = 'device-pitch-option';
        label.textContent = 'Pitch option';
        const select = document.createElement('select');
        select.id = 'device-pitch-option';
        ['Option 1 – Original pitch', 'Option 2 – Full offer breakdown'].forEach((name, i) => {
            const option = document.createElement('option');
            option.value = String(i);
            option.textContent = name;
            select.append(option);
        });
        select.value = String(Math.max(0, devicePitchOptions.indexOf(template)));
        select.addEventListener('change', () => {
            template.fields.forEach(field => {
                devicePitchDrafts[field.id] = document.getElementById(field.id)?.value || '';
            });
            const next = devicePitchOptions[Number(select.value)];
            renderTemplate(next);
            next.fields.forEach(field => {
                const value = devicePitchDrafts[field.id];
                if (value !== undefined && (!field.options || field.options.includes(value))) {
                    document.getElementById(field.id).value = value;
                }
            });
            updatePreview();
        });
        group.append(label, select);
        pitchForm.append(group);
    }

    {
        template.fields.forEach(field => {
            const label = document.createElement('label');
            label.textContent = field.label;
            label.htmlFor = field.id;

            let inputElement;
            if (field.type === 'text') {
                inputElement = document.createElement('input');
                inputElement.type = 'text';
                inputElement.id = field.id;
            } else if (field.type === 'dropdown') {
                inputElement = document.createElement('select');
                inputElement.id = field.id;
                field.options.forEach(option => {
                    const optionEl = document.createElement('option');
                    optionEl.value = option;
                    optionEl.textContent = option === '' && field.emptyLabel ? field.emptyLabel : option;
                    inputElement.appendChild(optionEl);
                });
            
            if (field.type === 'booltest') {
                inputElement = document.createElement('BUTTON');
                inputElement.id - field.id;
                
            } else

                if (field.valueMap) {
                    const description = document.createElement('div');
                    description.className = 'field-description';
                    description.textContent = ' ';
                    pitchForm.appendChild(description);
                }
            } else
                if (field.type === 'numtest') {
                inputElement = document.createElement('number');
                inputElement.type = 'text';
                inputElement.id = field.id;
                }

            inputElement.addEventListener('input', updatePreview);

            const group = document.createElement('div'); group.className = 'pitch-field'; group.append(label, inputElement); pitchForm.appendChild(group);
        });
    }

    if (template.name === 'Christmas deals') setupChristmasPrices();

    if (template.name === 'SIMO Pitch') {
        document.getElementById('simoData').placeholder = 'e.g. 80GB or Unlimited';
        document.getElementById('simoPrice').placeholder = 'e.g. 14.50';
        document.getElementById('simoPrice').inputMode = 'decimal';
        const hint = document.createElement('small');
        hint.id = 'simoSpeedHint';
        hint.textContent = 'Uncapped speeds automatically applied with roaming.';
        hint.hidden = true;
        document.getElementById('simoSpeed').setAttribute('aria-describedby', hint.id);
        document.getElementById('simoSpeed').parentElement.append(hint);
        const reset = document.createElement('button');
        reset.type = 'button';
        reset.textContent = 'Reset fields';
        reset.style.gridColumn = '1 / -1';
        reset.addEventListener('click', () => {
            document.getElementById('simoData').value = '';
            document.getElementById('simoPrice').value = '';
            document.getElementById('simoRoaming').value = 'No inclusive roaming';
            const speed = document.getElementById('simoSpeed');
            speed.disabled = false;
            speed.value = '100Mbps';
            delete speed.dataset.previousSpeed;
            updatePreview();
        });
        pitchForm.append(reset);
    }
    updatePreview();
}

function updateDeviceOptions() {
    const brandSelect = document.getElementById('CBrand');
    const deviceSelect = document.getElementById('CDeviceImage');

    if (!brandSelect || !deviceSelect) return;

    const selectedBrand = brandSelect.value;
    const devices = deviceDatabase[selectedBrand];

    deviceSelect.innerHTML = '';

    if (devices) {
        Object.keys(devices).forEach(deviceName => {
            const optionEl = document.createElement('option');
            optionEl.value = devices[deviceName];
            optionEl.textContent = deviceName;
            deviceSelect.appendChild(optionEl);
        });
    }

    updatePreview();
}

function updatePreview() {
    if (!currentTemplate) return;
    if (currentTemplate.name === 'Christmas deals') {
        preview.textContent = buildChristmasPitch();
        return;
    }
    if (currentTemplate.name === 'SIMO Pitch') {
        preview.textContent = buildSimoPitch();
        return;
    }

    // auto-calc tradtotal from devval and bonus
    const devValEl = document.getElementById('devval');
    const bonusEl = document.getElementById('bonus');
    const tradTotalEl = document.getElementById('tradtotal');
    
    if (devValEl && bonusEl && tradTotalEl) {
        const devVal = parseFloat(devValEl.value || 0) || 0;
        const bonusVal = document.getElementById('bonustoggle')?.value === 'With bonus' ? (parseFloat(bonusEl.value || 0) || 0) : 0;
        const total = devVal + bonusVal;
        tradTotalEl.value = total > 0 ? total.toFixed(2) : '';
    }

    // auto-calc monthly saving for Trade in Pitch (divide tradtotal by 24)
    const monthlyEl = document.getElementById('monthly');
    if (tradTotalEl && monthlyEl) {
        const raw = tradTotalEl.value || '';
        const num = parseFloat(raw.replace(/[^0-9.-]+/g, ''));
        if (!isNaN(num)) {
            monthlyEl.value = (num / 24).toFixed(2);
        } else {
            monthlyEl.value = '';
        }
    }

    let script = currentTemplate.baseText;
    if (currentTemplate.fields.some(field => field.id === 'deviceExtraBenefits') && !document.getElementById('deviceExtraBenefits')?.value) {
        script = script.replace('\n\nAdditional Benefits: [deviceExtraBenefits]', '');
    }
    currentTemplate.fields.forEach(field => {
        const placeholder = `[${field.id}]`;
        let value = document.getElementById(field.id)?.value || '';

        if (field.valueMap && field.valueMap[value]) {
            value = field.valueMap[value];
        }

        script = script.split(placeholder).join(value);
    });

    if (currentTemplate.name === 'Pitch Card (Not Working)') {
        const deviceImageSelect = document.getElementById('CDeviceImage');
        if (deviceImageSelect) {
            const selectedText = deviceImageSelect.options[deviceImageSelect.selectedIndex].text;
            script = script.replace('[CDeviceName]', selectedText);
        }
    }

    if (currentTemplate.name === 'Pitch Card (Not Working)') {
        const previewSection = document.getElementById('pitch-card-preview');
        if (previewSection) {
            previewSection.innerHTML = script;
        }
        preview.textContent = script;
    } else {
        preview.textContent = script;
    }
}

// Copy
copyButton.addEventListener('click', () => {
    if (!currentTemplate) return;

    if (currentTemplate.name === 'Christmas deals' && !pitchForm.reportValidity()) return;
    let script = currentTemplate.name === 'Christmas deals' ? buildChristmasPitch() : currentTemplate.name === 'SIMO Pitch' ? buildSimoPitch() : currentTemplate.baseText;
    if (currentTemplate.fields.some(field => field.id === 'deviceExtraBenefits') && !document.getElementById('deviceExtraBenefits')?.value) {
        script = script.replace('\n\nAdditional Benefits: [deviceExtraBenefits]', '');
    }
    currentTemplate.fields.forEach(field => {
        const placeholder = `[${field.id}]`;
        let value = document.getElementById(field.id)?.value || '';

        if (field.valueMap && field.valueMap[value]) {
            value = field.valueMap[value];
        }

        script = script.split(placeholder).join(value);
    });

    // Special handling for Pitch Card [CDeviceName]
    if (currentTemplate.name === 'Pitch Card (Not Working)') {
        const deviceImageSelect = document.getElementById('CDeviceImage');
        if (deviceImageSelect) {
            const selectedText = deviceImageSelect.options[deviceImageSelect.selectedIndex].text;
            script = script.replace('[CDeviceName]', selectedText);
        }
    }

    navigator.clipboard.writeText(script).then(() => {
        const originalText = copyButton.textContent;
        copyButton.textContent = 'Copied!';
        setTimeout(() => {
            copyButton.textContent = originalText;
        }, 2000);
    }).catch(err => {
        document.getElementById('copy-status').textContent = 'Copy unavailable. Select the message and copy it manually.';
    });
});











