// code that displays the widget using the scriptable app on ios
// @ts-check

// structure:
// json to keep all kanji
// json to remember which kanji is currently selected and its state
// upon appearance edit familiarity

//quirk: widget refreshes after every button press



const writeData = {
    "state" : 1,
    "refresh" : Date.now()
}

// #region import files 
    const fm = FileManager.local()
    const path = fm.joinPath(fm.documentsDirectory(),"state.json")
    // fm.writeString(path,JSON.stringify(writeData))

    const data = JSON.parse(fm.readString(path))
    console.log(data)
// #endregion


//concept: RNG multiplied by total valid weight (0 if empty), then each check compares against each weight
function randomRank(fullList) {
    
    let listLength, kanjiList
    let rankWeights = [1,2,3,4]
    
    if (fullList.info.rank_1_count == 0) {
        rankWeights[0] = 0 }
    if (fullList.info.rank_2_count == 0) {
        rankWeights[1] = 0 }
    if (fullList.info.rank_3_count == 0) {
        rankWeights[2] = 0 }
    if (fullList.info.rank_4_count == 0) {
        rankWeights[3] = 0 }

    let weight = Math.random() *  (rankWeights.reduce((acc,x) => acc+x, 0))
    console.log(rankWeights)
    console.log(weight)


    if (weight < rankWeights[3]) {
        console.log("fresh tier")
        kanjiList = fullList.fresh
        listLength = fullList.info.rank_4_count
        data.rank = "fresh"
    }
    else if ((weight -= rankWeights[3]) < rankWeights[2]) { //subtract fresh weight and recheck
        console.log("unfamiliar tier")
        kanjiList = fullList.unfamiliar
        listLength = fullList.info.rank_3_count
        data.rank = "unfamiliar"
    }
    else if ((weight -= rankWeights[2]) < rankWeights[1]) { //subtract unfamiliar weight and recheck
        console.log("normal tier")
        kanjiList = fullList.normal
        listLength = fullList.info.rank_2_count
        data.rank = "normal"
    }
    else if ((weight -= rankWeights[1]) < rankWeights[0]) { //subtract normal weight and recheck
        console.log("familiar tier")
        kanjiList = fullList.familiar
        listLength = fullList.info.rank_1_count
        data.rank = "familiar"
    }

    return [listLength,kanjiList]
}



//check if the widget should be reset
if (data.refresh < Date.now()) {

    //read the kanji json
    const fullList = JSON.parse(fm.readString(fm.joinPath(fm.documentsDirectory(),"kanji.json")))

    //select tier class
    // const listLength=500, kanjiList=fullList.fresh
    const [listLength,kanjiList] = randomRank(fullList)

    //random kanji from selected rank list
    const randID = Math.floor(Math.random() * (listLength))


    //pick a new kanji and reset the state
    console.log("time to refresh")
    data.state = 1
    data.refresh = Date.now() + 30 * 60 * 1000,
    data.pos = randID 

    console.log(kanjiList[randID].id,fullList[data.rank][data.pos].id)

    data.id = kanjiList[randID].id
    data.kanji = kanjiList[randID].kanji
    data.reading = kanjiList[randID].reading
    data.english = kanjiList[randID].english
    data.appearance = kanjiList[randID].appearance

    fm.writeString(path,JSON.stringify(data))
}

const kanji = data.kanji
const kana = data.reading
const english = data.english[0].toUpperCase() + data.english.slice(1)
const appearance = data.appearance


function displayKanji(kanji,vertstack,size) {
    const kanjirow = vertstack.addStack()
        kanjirow.addSpacer()
        const kanjitext = kanjirow.addText(kanji) 
            kanjitext.font = new Font("hiraginoSans-W6",size)
            kanjitext.lineLimit = 1
            kanjitext.minimumScaleFactor = 0.25
            kanjitext.centerAlignText()
        kanjirow.addSpacer()

    return kanjitext;
}

function displayEnglish(english,vertstack,size) {
    const englishrow = vertstack.addStack()
            englishrow.addSpacer()
            const englishtext = englishrow.addText(english)
                englishtext.font = Font.semiboldSystemFont(size)
                englishtext.lineLimit = 0
                englishtext.minimumScaleFactor = 0.25
                englishtext.leftAlignText()
            englishrow.addSpacer()

    return englishtext;
}

function displayKana(kana,vertstack,size) {
    const kanarow = vertstack.addStack()
        kanarow.addSpacer()
        const kanatext = kanarow.addText(kana)
            kanatext.font = new Font("hiraginoSans-W4",size)
            kanatext.lineLimit = 1
            kanatext.minimumScaleFactor = 0.25
            kanatext.leftAlignText()
        kanarow.addSpacer()
    
    return kanatext;
}



if (args.widgetAction?.id === "Reveal") {
    data.state = 2
    fm.writeString(path,JSON.stringify(data))
}

else if (args.widgetAction?.id === "Good") {
    data.state = 3
    
    //read the kanji json
    const fullList = JSON.parse(fm.readString(fm.joinPath(fm.documentsDirectory(),"kanji.json")))

    //increment both insteances of appearance
    data.appearance = ++fullList[data.rank][data.pos].appearance

    //promote rank of kanji
    if (data.rank!="familiar") {
        const ranks = ["fresh","unfamiliar","normal","familiar"]
        const rankCount = ["rank_4_count","rank_3_count","rank_2_count","rank_1_count"]
        const currentRankPos = ranks.indexOf(data.rank) //returns position in array       
        const listLength = fullList.info[rankCount[currentRankPos]]
        console.log("swapping and popping for promote")

        //swap temp with last element to pop in O(1)
        const temp = fullList[data.rank][data.pos]
        fullList[data.rank][data.pos] = fullList[data.rank][listLength-1]

        //pop last element without swapping temp in
        fullList[data.rank].pop()
        fullList.info[rankCount[currentRankPos]]--

        //append temp to next rank
        fullList[ranks[currentRankPos+1]].push(temp)
        fullList.info[rankCount[currentRankPos+1]]++

        //update data rank and pos
        data.rank = ranks[currentRankPos+1]
        data.pos = fullList[data.rank].length - 1
    }

    fm.writeString(path,JSON.stringify(data))
    fm.writeString(fm.joinPath(fm.documentsDirectory(),"kanji.json"),JSON.stringify(fullList))
}

else if (args.widgetAction?.id === "Bad") {
    data.state = 3

    //read the kanji json
    const fullList = JSON.parse(fm.readString(fm.joinPath(fm.documentsDirectory(),"kanji.json")))

    //increment both insteances of appearance
    data.appearance = ++fullList[data.rank][data.pos].appearance

    //demote rank of kanji
    if (data.rank!="fresh") {
        const ranks = ["fresh","unfamiliar","normal","familiar"]
        const rankCount = ["rank_4_count","rank_3_count","rank_2_count","rank_1_count"]
        const currentRankPos = ranks.indexOf(data.rank) //returns position in array       
        const listLength = fullList.info[rankCount[currentRankPos]]
        console.log("swapping and popping for demote")

        //swap temp with last element to pop in O(1)
        const temp = fullList[data.rank][data.pos]
        fullList[data.rank][data.pos] = fullList[data.rank][listLength-1]

        //pop last element without swapping temp in
        fullList[data.rank].pop()
        fullList.info[rankCount[currentRankPos]]--

        //append temp to PREV rank
        fullList[ranks[currentRankPos-1]].push(temp)
        fullList.info[rankCount[currentRankPos-1]]++

        //update data rank and pos
        data.rank = ranks[currentRankPos-1]
        data.pos = fullList[data.rank].length - 1
    }

    fm.writeString(path,JSON.stringify(data))
    fm.writeString(fm.joinPath(fm.documentsDirectory(),"kanji.json"),JSON.stringify(fullList))
}



const widget = new ListWidget();
const isLockScreen = config.widgetFamily?.startsWith("accessory");
if (isLockScreen) {
    displayLockScreen()
}
else {
    displayHomeScreen()
}
//display must switch depending on home or lock screen


function displayLockScreen() {
    switch (data.state) {
        case 1: {
            console.log("test1")
            const check = widget.addStack()
                check.centerAlignContent()
                check.layoutVertically()

                check.addSpacer()
                    displayKanji(kanji,check,80)
                check.addSpacer()
                    const button = check.addStack() //horizontal stack for centering
                        button.addSpacer()
                        button.addButton("Show",{id:"Reveal"})
                        button.addSpacer()
                check.addSpacer()
            break;
        }

        case 2: {
            console.log("test2")
            const sides = widget.addStack()
            //horizontal stacking
            sides.centerAlignContent()

            const answer = sides.addStack()
                answer.layoutVertically()
                answer.centerAlignContent()

                answer.addSpacer()
                    displayKana(kana,answer,20)
                answer.addSpacer(3)
                    displayKanji(kanji,answer,60)
                answer.addSpacer(5)
                    displayEnglish(english,answer,20)
                answer.addSpacer()

            //take feedback using buttons
            const feedback = sides.addStack()
                feedback.layoutVertically()
                feedback.centerAlignContent()

                feedback.addSpacer()
                    feedback.addButton("✔️",{id:"Good"})
                feedback.addSpacer(2)
                    feedback.addButton("✖️",{id:"Bad"})
                feedback.addSpacer()
            
            break;
        }

        case 3: {
            console.log("test3")
            const sides = widget.addStack()
            //horizontal stacking
            sides.centerAlignContent()
            sides.addSpacer()

            const words = sides.addStack()
                words.layoutVertically()
                words.centerAlignContent()
    
                    displayKana(kana,words,15) //FURIGANA
                words.addSpacer(3)
                    displayKanji(kanji,words,40) //KANJI

            sides.addSpacer(0)

            const meaning = sides.addStack()
                meaning.layoutVertically() //vertical stack
                meaning.centerAlignContent()
                
                meaning.addSpacer()
                    displayEnglish(english,meaning,15)
                meaning.addSpacer()

            break;
        }

    }
}

function displayHomeScreen() {
    switch (data.state) {
        case 1: {
            console.log("test1")
            const check = widget.addStack()
                check.centerAlignContent()
                check.layoutVertically()

                check.addSpacer()
                    displayKanji(kanji,check,45)
                check.addSpacer()
                    const button = check.addStack() //horizontal stack for centering
                        button.addSpacer()
                        button.addButton("Show",{id:"Reveal"})
                        button.addSpacer()
                check.addSpacer(5)

                    const count = check.addStack()
                    count.addSpacer()
                        count.addText(`Seen: ${appearance} `).font = Font.systemFont(9)

            break;
        }

        case 2: {
            console.log("test2")
            const sides = widget.addStack()
            //horizontal stacking
            sides.centerAlignContent()
            
            const answer = sides.addStack()
                answer.layoutVertically()
                answer.centerAlignContent()

                answer.addSpacer()
                    displayKana(kana,answer,15)
                answer.addSpacer(3)
                    displayKanji(kanji,answer,50)
                answer.addSpacer(5)
                    displayEnglish(english,answer,10)
                answer.addSpacer()

            //take feedback using buttons
            const feedback = sides.addStack()
                feedback.layoutVertically()
                feedback.centerAlignContent()

                feedback.addSpacer()
                    feedback.addButton("✔️",{id:"Good"})
                feedback.addSpacer(5)
                    feedback.addButton("✖️",{id:"Bad"})
                feedback.addSpacer()

            break;
        }

        case 3: {
            console.log("test3")

            const words = widget.addStack()
                words.layoutVertically()
                words.centerAlignContent()

                words.addSpacer()            
                    displayKana(kana,words,15) //FURIGANA
                words.addSpacer(5)
                    displayKanji(kanji,words,40) //KANJI
                words.addSpacer()
                    displayEnglish(english,words,15)
                words.addSpacer(15)

            break;
        }

    }
}


Script.setWidget(widget)
Script.complete()