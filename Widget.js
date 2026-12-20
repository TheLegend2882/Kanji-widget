// code that displays the widget using the scriptable app on ios
// @ts-check

// structure:
// json to keep all kanji
// json to remember which kanji is currently selected and its state


//to do:
//build the json for storing kanji
//write code for refreshing


// const kanji = "海"
// const kunyomi = "うみ"
// const onyomi = "カイ"
// const english = "Ocean"


const writeData = {
    "state" : 1,
    "refresh" : Date.now() - 60 * 60 * 1000,

    "id": 1,
    "kanji" : "海",
    "reading" : "うみ,カイ",
    "english" : "Ocean"
}

// #region import files 
    const fm = FileManager.local()
    const path = fm.joinPath(fm.documentsDirectory(),"state.json")
    // fm.writeString(path,JSON.stringify(writeData))

    const data = JSON.parse(fm.readString(path))
    console.log(data)

// #endregion


//temporary RNG
    const tempId = Math.round(Math.random() * 499) + 1


//check if the widget should be reset
if (data.refresh < Date.now()) {
    //read the kanji json
    const kanjiList = JSON.parse(fm.readString(fm.joinPath(fm.documentsDirectory(),"kanji.json")))

    //pick a new kanji and reset the state
    console.log("time to refresh")
    data.state = 1
    data.refresh = Date.now() + 60 * 60 * 1000,

    console.log(kanjiList.fresh[tempId].id)
    data.id = kanjiList.fresh[tempId].id
    data.kanji = kanjiList.fresh[tempId].kanji
    data.reading = kanjiList.fresh[tempId].reading
    data.english = kanjiList.fresh[tempId].english
    data.appearance = kanjiList.fresh[tempId].appearance
//prefix ++ to count appearances

    fm.writeString(path,JSON.stringify(data))
}

const kanji = data.kanji
const kana = data.reading
const english = data.english[0].toUpperCase() + data.english.splice(1)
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
            kanatext.lineLimit = 0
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
    fm.writeString(path,JSON.stringify(data))
    //code to update frequency
}
else if (args.widgetAction?.id === "Bad") {
    data.state = 3
    fm.writeString(path,JSON.stringify(data))
    //code to update frequency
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
//             sides.addSpacer()
            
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
            
//             sides.addSpacer(10)

            //take feedback using buttons
            const feedback = sides.addStack()
                feedback.layoutVertically()
                feedback.centerAlignContent()

                feedback.addSpacer()
                    feedback.addButton("✔️",{id:"Good"})
                feedback.addSpacer(2)
                    feedback.addButton("✖️",{id:"Bad"})
                feedback.addSpacer()
                

            
//             sides.addSpacer()
            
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

//                 words.addSpacer()            
                    displayKana(kana,words,15) //FURIGANA
                words.addSpacer(3)
                    displayKanji(kanji,words,40) //KANJI
//                 words.addSpacer()

            sides.addSpacer(0)
            // words.backgroundColor = Color.green()

            const meaning = sides.addStack()
                meaning.layoutVertically() //vertical stack
                meaning.centerAlignContent()
                
                meaning.addSpacer()
                    displayEnglish(english,meaning,15)
                meaning.addSpacer()

//             sides.addSpacer()
            // reading.backgroundColor = Color.green();
            break;
        }

    }
}


Script.setWidget(widget)
Script.complete()