const { fetchJson, range, parseMarkdown } = require('./lib/function')
const { Telegraf, Context , Markup} = require('telegraf')
const help = require('./lib/help')
const tele = require('./lib/tele')
const chalk = require('chalk')
const os = require('os')
const fs = require('fs')
const axios = require('axios')
const FormData = require('form-data') ;
const { apikey, bot_token, owner, ownerLink, version, prefix } = JSON.parse(fs.readFileSync(`./config.json`))
let entertainment = {}

const yukiTrade = new Telegraf('7338472167:AAEVkYy44Z2LEHesnAX4wKCXy4OqcQlxG60') ; 

let users = JSON.parse(fs.readFileSync(`./Yuki_Data/Users.json`)) ; 



yukiTrade.start((ctx) => {
    ctx.reply('هلاااا ، كيف السوق معاك يا زولي؟');
	let user = ctx.chat.id ;
	const isOG = users.includes(user) ; 
	if (!isOG) {
		users.push(user) ;
		fs.writeFileSync(`./Yuki_Data/Users.json` , JSON.stringify(users , null , 2 ))
	}
});

//xs
yukiTrade.on('message', async (lol) => {

	try {
		const body = lol.message.text || lol.message.caption || ''
		comm = body.trim().split(' ').shift().toLowerCase()
		cmd = false
		if (prefix != '' && body.startsWith(prefix)) {
			cmd = true
			comm = body.slice(1).trim().split(' ').shift().toLowerCase()
		}
		const command = comm
		const args = await tele.getArgs(lol)
		const user = tele.getUser(lol.message.from)

		const reply = async (text) => {
			for (var x of range(0, text.length, 4096)) {
				return await lol.replyWithMarkdown(text.substr(x, 4096), { disable_web_page_preview: true })
			}
		}

		if (entertainment[lol.update.message.from.id] && entertainment[lol.update.message.from.id] === lol.update.message.text.toLowerCase()) {
			delete entertainment[lol.update.message.from.id]
			return reply('Jawaban Anda benar.')
		}

  







const isImage = lol.message.hasOwnProperty('photo')
		const isVideo = lol.message.hasOwnProperty('video')
		const isAudio = lol.message.hasOwnProperty('audio')
		const isSticker = lol.message.hasOwnProperty('sticker')
		const isContact = lol.message.hasOwnProperty('contact')
		const isLocation = lol.message.hasOwnProperty('location')
		const isDocument = lol.message.hasOwnProperty('document')
		const isAnimation = lol.message.hasOwnProperty('animation')
		const isMedia = isImage || isVideo || isAudio || isSticker || isContact || isLocation || isDocument || isAnimation




	var typeMessage = body.substr(0, 50).replace(/\n/g, '')
		if (isImage) typeMessage = 'Image'
		else if (isVideo) typeMessage = 'Video'
		else if (isAudio) typeMessage = 'Audio'
		else if (isSticker) typeMessage = 'Sticker'
		else if (isContact) typeMessage = 'Contact'
		else if (isLocation) typeMessage = 'Location'
		else if (isDocument) typeMessage = 'Document'
		else if (isAnimation) typeMessage = 'Animation'
		
		
		///beb
		const chalk = require('chalk')
		var message = lol.message
var groupName = message.chat.title 
const isGroup = lol.chat.type.includes('group') ;
const isCmd = cmd ; 


if (!isGroup && !isCmd) console.log(chalk.whiteBright('├'), chalk.cyanBright('[ PRIVATE ]'), chalk.whiteBright(typeMessage), chalk.greenBright('from'), chalk.whiteBright(user.full_name))
		if (isGroup && !isCmd) console.log(chalk.whiteBright('├'), chalk.cyanBright('[  GROUP  ]'), chalk.whiteBright(typeMessage), chalk.greenBright('from'), chalk.whiteBright(user.full_name), chalk.greenBright('in'), chalk.whiteBright(groupName))
		if (!isGroup && isCmd) console.log(chalk.whiteBright('├'), chalk.cyanBright('[ COMMAND ]'), chalk.whiteBright(typeMessage), chalk.greenBright('from'), chalk.whiteBright(user.full_name))
		if (isGroup && isCmd) console.log(chalk.whiteBright('├'), chalk.cyanBright('[ COMMAND ]'), chalk.whiteBright(typeMessage), chalk.greenBright('from'), chalk.whiteBright(user.full_name), chalk.greenBright('in'), chalk.whiteBright(groupName))







		
	
	const isCreator = parseInt(lol.from.id) == parseInt(412504520) ; 
	const fs = require('fs') ; 
	
	
	
    


	

	
	

	
	
	let klam = lol.message.text ;
	
	let checks = !isMedia && klam.split('').some(char => !isNaN(char) && char !== ' ') ;

if (klam && !isCmd && checks && !isMedia) {
	
	try {
let string = lol.message.text ; 
		let txt = string.replace(/^\D+/g,'') ; 
		
		let amount = parseFloat(txt.split(" ")[0]) ;
		let coin = txt.split(" ")[1] ;
	
		var capi = await fetchJson (`https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${coin}&tsyms=USD&api_key=eab68cd4dd656c344b41d0cd82844a15197e6a33f53a0d2dce903e54783a1f0e`) ; 
		let RAW = capi.RAW ; 
		if (RAW) {
			coin = coin.toUpperCase() ; 
		const api = capi.RAW[coin].USD ; 
		
		let symbol = api.FROMSYMBOL ; 
		let price = (parseFloat(api.PRICE)).toFixed(3) ; 
		let pct = (parseFloat(capi.DISPLAY[coin].USD.CHANGEPCTDAY)).toFixed(2) ;
		if (  pct.startsWith('-')  )
		{ pct = pct } 
		
		else
		 {
		 	pct = '+' + pct
		 	} ;
		
		let usd = parseFloat( amount * price) ; 
		let sdg = parseFloat(usd * 2550)//).toFixed(2) ; 
		let egp =parseFloat(usd * 50.5)//).toFixed(2) ; 
		
		
		
		if (sdg >= 1e9) { sdg = (sdg/1e9).toFixed(7) + 'b'} ;
if (sdg >=1e6) { sdg = (sdg/1e6).toFixed(5) + 'm'} ;
if (sdg >= 1e3) { sdg = (sdg/1e3).toFixed(3) + 'k'} ;
if (sdg < 1000) {sdg = sdg.toFixed(2) } ; 


if (egp >= 1e9) { egp = (egp/1e9).toFixed(7) + 'b' };
if (egp >=1e6) {egp = (egp/1e6).toFixed(5) + 'm' };
if (egp >= 1e3) { egp = (egp/1e3).toFixed(3) + 'k' };
if (egp < 1000) { egp = (egp).toFixed(2) } ;

if (usd >= 1e9) { usd = (usd/1e9).toFixed(7) + 'b'} ;
if (usd >=1e6) { usd = (usd/1e6).toFixed(5) + 'm'} ;
if (usd >= 1e3) { usd = (usd/1e3).toFixed(3) + 'k'} ;
if (usd < 1000) { usd = (usd).toFixed(2) } ;
		
		
		
		
		
		
		await lol.reply (`${(coin).toUpperCase()}/USDT 📊\n${price}$   ||   ${pct}%\n${amount} ${(coin).toLowerCase()}¬\n==>    ${usd} usd.\n==>    ${sdg} sdg.\n==>    ${egp} egp.`)
		}
	}
	
	catch (error){
		console.log(`trama theres an error @:` , error)
	}
	
		
	}



	
	if (!isMedia && klam && klam == 'يوكي' || klam == 'yuki' ){
	let isKobani = lol.from.id == '877437514'
if (isKobani){
			await lol.reply ('كوباني يا عارض ، امرق من السوق خلي الناس تتنفس' , {
                reply_to_message_id: lol.message.message_id,
            })
		}
		 if (isCreator){
		    const typ = [ 'اوووو المطور شخصياً ، اها يا زولي القراية ماشة كيف؟' ,
				 'المكتب زاتو بناديني معقولة' ,
				 'طلباتك أوامر ، أي خدمة يا مكنة؟' ,
				 'أمتع مبرمج في البلد دي ، أها الكود بتاعي ماشي  كيف؟' ,
				 'هندسة يا هندسة ، الخبر شنو' ] ;
		    const random = typ[Math.floor(Math.random() * typ.length)] ;
		    await lol.reply (random , {
                reply_to_message_id: lol.message.message_id,
            })
		 }
		 
		 else if (!isCreator && !isKobani){
  const typ =  [  'احكي',
    'عيوني' ,
     'عايز حاجة؟' ,
     'أهلييين' , 
     'أوووو حبيبنا ياخ',
    'وين يا ز9999لي',
    'جمبك',
    'اللمور و الصحة',
    'اللخبار',
    'رايك شنو في الاسم الجميل دا',
     'الدنيا ضلام ما سامعاك',
	      'يا قلب يوكي 🤍',
	      'يا عيون يوكي 🤍',
	      'أجمل من يناديني 💕',
	      'وين انت ياخ ، من قبيل منتظراك ☹️',
	      'عيون و قلب و أي حاجة حلوة في حياة يوكي ☹️❤️',
	      'ماف اي دلع يوكي ناشفة كدا بس؟ ☹️',
	      'زعلانة منك انا ما تتكلم معاي ☹️',
	      'اذا عايز تتكلم معاي رسل (-يوكي + الكلام) ❤️'];
  const random = typ[Math.floor(Math.random() * typ.length)];
   await lol.reply (random , {
                reply_to_message_id: lol.message.message_id,
            })
   }
   
   }



switch (command) {
	
	
		case 'p' : case 'س' : {
		   
			let coin = klam.split(" ")[1].toUpperCase() ; 
			 if (!coin) { coin = 'BTC'}
			//let coin = args.join(" ") ; 
			try {
			let api = await fetchJson(`https://api.binance.com/api/v3/ticker/24hr?symbol=${coin}USDT`)
			const symbol = api.symbol ; 
	if (symbol){
		
			let symb = api.symbol.split('USDT')[0] ; 
			const price = parseFloat(api.lastPrice) + '$' ; 
			const low = parseFloat(api.lowPrice)  + '$' ;
			const high = parseFloat(api.highPrice) + '$' ; 
			let volume = parseFloat(api.volume) ; 
			let rate = parseFloat(api.priceChangePercent).toFixed(1) ; 
			
			if (volume >= 1e9){
				volume = (volume/1e9).toFixed(3) + 'b' + '$' ; 
			}
			else if (volume >= 1e6){
				 volume = (volume/1e6).toFixed(3) + 'm' + '$' ; 
			}
			else if (volume >= 1e3){
				volume = (volume/1e3).toFixed(3) + 'k' +'$'; 
			}
			else {
				volume = volume + '$'
			}
			let txt = '' ;
		    txt += `\n\nاســـم الـعـمـلـة:   ${symb} 🀄.` ; 
		    txt += `\nالـســعــر:   ${price} 💰.`
		    txt += `\nالـنـسـبـة:   ${rate}%  ↕️.`; 
		    txt += `\nالقــمـــة:   ${high} 📈.` ; 
		    txt += `\nالــقـــاع:   ${low} 📉.` ; 
		    txt += `\nالحــجـــم:   ${volume} 📊.` ; 
		  /* 
		let tips = ['اها يا زولي جغمت السوق ولا السوق جغمك؟.🧐', 
		'الصبر مفتاح الفرج يا زولي.✅',
		'اسي عليك الله دي عملة ليك مع الرجال.؟🫤',
		'الوقت كالسيف ان لم تقطعه ، السوق بفنقس بيك.👌',
		'ما تخش في صفقة براك عارف ليه؟ ، لأنو براك أوباما.😆',
		'البشوفك كل مرة ترسل يقول عنده 1 btc ، ما ال10$ الماعطنا بيها دي.🫤',
		'انا بوت في التلجرام ، لكن انت بوت في التداول يا زولي ههههه.',
		'تقوم بينا تقع بينا حن علينا وب علينا.💃🏼',
		'اسمع نصيحتى اطلع من العملة دي يا زولي.🥱']
let tip = tips[Math.floor(Math.random() * tips.length)]	 ;

txt += `\n\n${tip}`
*/

			await lol.reply(txt, {reply_to_message_id: lol.message.message_id}) ;
	}
	else if (!symbol){
		await lol.reply("عذراً ، لم أجد العملة في قاعدة البيانات.")
	}
	}
	
	catch (error) {
		console.log(error)
	}
		}
		
		break ; 
		
	/*
	case 't':{
		let txt = lol.message.text ;
		const info = txt.replace(/^\D+/g,'') ;
		let amount = info.split(" ")[0] ;
		let coin = info.split(" ")[1].toUpperCase() ; 
		
		const cmcApi = fetchJson(`https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest?CMC_PRO_API_KEY=895e32ab-d055-43ff-9bb4-ee458d642b71&symbol=${coin}`) ; 
		
		if (cmcApi.status.error_code == 0)  {
			let name = cmcApi.data.${coin}.name ; 
			let symbol = cmcApi.data.{coin}.symbol ; 
			let price = cmcApi.data.${coin}.quote.USD.
			
			
			
		}
		
	
		
	}
	*/
	
	
	
	case 'details' : case 'det' : case 'd': case 'تفاصيل': case 'ت': {
		
		let coin = args.join(" ") ; 
	try {
		var capi = await fetchJson(`https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${coin}&tsyms=usd&api_key=eab68cd4dd656c344b41d0cd82844a15197e6a33f53a0d2dce903e54783a1f0e`) ; 
		let RAW = capi.RAW ; 
	
			if (RAW){
				coin = coin.toUpperCase()
			
			let api = capi.DISPLAY[coin].USD ; 
			
			var datas = api.MARKET ; 
			var name = api.FROMSYMBOL ; 
			var price = api.PRICE  ; 
			
			var h1 = api.HIGHHOUR ;
			var l1 = api.LOWHOUR ; 
			var v1 = api.VOLUMEHOURTO ;
		    var c1 = api.CHANGEPCTHOUR + '%' ;
			
			
			var h24 = api.HIGH24HOUR ; 
			var l24 = api.LOW24HOUR ; 
			var v24 = api.VOLUME24HOURTO ;
			var c24 = api.CHANGEPCT24HOUR +'%' ; 
			
			var supply = api.SUPPLY ; 
			var mktcap = api.MKTCAP ; 
			var date = api.LASTUPDATE ; 
			
				await lol.reply(`🀄 Token: ${name}\n💰 Price(Now): ${price}\n📊 Data: ${datas}\n\n↕️ Vol(1h): ${v1}\n↗️ High(1h):${h1}\n↘️ Low(1h):${l1}\n🔄️ Change(1h): ${c1}\n\n↕️ Vol(24h): ${v24}\n↗️ High(24h): ${h24}\n↘️ Low(24h): ${l24}\n🔄️ Change(24h): ${c24}\n\n📊 Market Cap: ${mktcap}\n📬 ToT Supply: ${supply}\n📅 Last Update: ${date}`)
			}
}
			catch (err) {
				console.log(err)
			}
	
		
	
		
	}
	
	
	break ; 
	
	
	
	case 'fag' : {
		let api = await fetchJson(`https://pro-api.coinmarketcap.com/v3/fear-and-greed/latest?CMC_PRO_API_KEY=895e32ab-d055-43ff-9bb4-ee458d642b71`) ; 
		let index = api.data.value ; 
		let time = api.data.update_time ; 
		let clas = api.data.value_classification ;
		
	time = 	time.split('T')[0] ; 
	switch (clas){
		case 'Greed' : {
			clas = 'طــمــع'
		}
		
		break ; 
		
		case 'Fear' : {
			clas = 'خــــوف'
		}
		
		break ;
		
		case 'Neutral' : {
			clas = 'مــحــايــد'
		}
		
		break ;
	}
		
		let text = "مـــؤشـــر الخــوف و الــطــمــع 🎭\n\n" ;
		text += `الــمؤشـــر:   ${index} 📊\n` ;
		text += `الــحــالــة:   ${clas} ✅\n` ; 
		text += `الــتـــاريــخ:    ${time} 📅`
		
		await lol.reply(text , {reply_to_message_id: lol.message.message_id})
	}
	
	break ; 
	
	case 'p2p' : {
		
		
    try {
        // Preparing the request payload
        const params = {
            asset: 'USDT',  // The asset you're interested in
            fiat: 'SDG',    // The fiat currency
            page: 1,        // The page number of results
            rows: 10,       // The number of results per page
            tradeType: 'BUY' // 'BUY' or 'SELL'
        };

        const response = await axios.get('https://p2p.binance.com/bapi/c2c/v2/friendly/c2c/adv/search', {
            params: params
        });
        return response.data; // Returns the data in JSON format
    } catch (error) {
        console.error('Error fetching data from Binance P2P API:', error);
        return null; // Return null if the fetch fails
    }
    
     const data = response;
    if (data && data.data) {
        const ads = data.data.map(ad => {
            return `Advertiser: ${ad.publisher.nickname}, Price: ${ad.price} ${ad.asset}, Limit: ${ad.minAmount} - ${ad.maxAmount} ${ad.fiat}`;
        }).join('\n\n');

        lol.reply(`Current P2P Advertisements for SDG/USDT:\n\n${ads}`);
    } else {
        lol.reply('Failed to retrieve P2P data from Binance or no ads available.');
    }
		
		
		
		
	}
	
	break; 
	
	case 'gecko' : {
		let gecko = JSON.parse(fs.readFileSync(`./Yuki_Data/coingecko.json`)) ; 
		
		let api = await axios.get(`https://api.coingecko.com/api/v3/coins/list`) ;
		var list = api.data ; 
		for (var x of list) {
			let symb = x.symbol ;
			let coin_id = x.id ; 
			gecko.push({symbol: symb , id : coin_id}) ;
			fs.writeFileSync(`./Yuki_Data/coingecko.json` , JSON.stringify(gecko))
		}
	}
	
	break ; 
	
	
	case 'gp' : {
		
		let gecko = JSON.parse(fs.readFileSync(`./Yuki_Data/coingecko.json`)) ; 
		let coinx = args.join(" ") ; 
	let theog =	gecko.find(coc => coc.symbol == coinx) ;
	await lol.reply(theog.symbol) ; 
	await lol.reply(theog.id)
		
	//	let gapi = await axios.get(`https://api.coingecko.com/api/v3/coins/${coin}`) ; 
	
	
	}	
} /////////end of switch



/*
const { Telegraf } = require('telegraf');

// Initialize the bot with your token
const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

// Array to store subscriber user IDs
const subscribers = [];

// Command to subscribe
bot.command('subscribe', (ctx) => {
  const userId = ctx.from.id; or ctx.chat.id 
  if (!subscribers.includes(userId)) {
    subscribers.push(userId);
    ctx.reply('You are now subscribed to the bot!');
  } else {
    ctx.reply('You are already subscribed.');
  }
});

// Command to unsubscribe
bot.command('unsubscribe', (ctx) => {
  const userId = ctx.from.id;
  const index = subscribers.indexOf(userId);
  if (index > -1) {
    subscribers.splice(index, 1);
    ctx.reply('You are now unsubscribed from the bot!');
  } else {
    ctx.reply('You were not subscribed.');
  }
});

// Command to broadcast a message to all subscribers
bot.command('broadcast', (ctx) => {
  const message = ctx.message.text.split('/broadcast ')[1]; // Get message after command
  if (message) {
    subscribers.forEach((subscriberId) => {
      bot.telegram.sendMessage(subscriberId, message).catch((error) => {
        console.error(`Error sending message to ${subscriberId}: ${error}`);
      });
    });
    ctx.reply('Broadcast message sent to all subscribers!');
  } else {
    ctx.reply('Please provide a message to send.');
  }
});

// Start the bot
bot.launch();


  */






	
}

catch (e) {
		console.log(chalk.whiteBright('├'), chalk.cyanBright('[  ERROR  ]'), chalk.redBright(e))
	} ; 
	
	
}) //// end of bot.on
	
//xs
	
yukiTrade.command('cast', async (lol) => {
    // Extract the message to be sent after the '/cast ' command
    const message = lol.message.text.split('/cast ')[1];

    // Check if a message was provided
    if (!message) {
        return lol.reply('Please provide a message to broadcast.');
    }

    // Iterate through the list of users and send the message
    users.forEach(async (u) => {
        try {
            await yukiTrade.telegram.sendMessage(412504520, message);
        } catch (error) {
            console.error(`Error sending message to ${u}: ${error}`);
        }
    });

    // Reply to the command invoker
    lol.reply('Broadcast message sent to all subscribers!');
});


yukiTrade.launch().then(() => {
    console.log('Bot is running...');
});




process.once('SIGINT', () => yukiTrade.stop('SIGINT'))
process.once('SIGTERM', () => yukiTrade.stop('SIGTERM'))
