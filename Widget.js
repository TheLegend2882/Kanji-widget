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
    "kunyomi" : "うみ",
    "onyomi" : "カイ",
    "english" : "Ocean"
}

// #region import files 
    const fm = FileManager.local()
    const path = fm.joinPath(fm.documentsDirectory(),"state.json")
    // fm.writeString(path,JSON.stringify(writeData))

    const data = JSON.parse(fm.readString(path))
    console.log(Date.now(), data.refresh)

    const kanjiList = JSON.parse(fm.readString(fm.joinPath(fm.documentsDirectory(),"kanji.json")))
// #endregion


//temporary RNG
    const tempId = Math.round(Math.random() * 799) 


//check if the widget should be Reset
if (data.refresh < Date.now()) {
    //pick a new kanji and reset the state
    console.log("time to refresh")
    data.state = 1
    data.refresh = Date.now() + 60 * 60 * 1000,

    console.log(kanjiList.fresh[tempId].id)
    data.id = kanjiList.fresh[tempId].id
    data.kanji = kanjiList.fresh[tempId].kanji
    data.kunyomi = kanjiList.fresh[tempId].reading
    data.english = kanjiList.fresh[tempId].english
    data.appearance = kanjiList.fresh[tempId].appearance
//prefix ++ to count appearances

    fm.writeString(path,JSON.stringify(data))
}

const kanji = data.kanji
const kana = data.reading
const english = data.english
const appearance = data.appearance

function displayKanji(kanji,vertstack) {
    const kanjirow = vertstack.addStack()
        kanjirow.addSpacer()
        const kanjitext = kanjirow.addText(kanji) 
            kanjitext.font = new Font("hiraginoSans-W6",40)
            kanjitext.lineLimit = 1
            kanjitext.minimumScaleFactor = 0.5
            kanjitext.centerAlignText()
        kanjirow.addSpacer()

    return kanjitext;
}

function displayEnglish(english,vertstack) {
    const englishrow = vertstack.addStack()
            englishrow.addSpacer()
            const englishtext = englishrow.addText(english)
                englishtext.font = Font.semiboldSystemFont(10)
                englishtext.lineLimit = 0
                englishtext.minimumScaleFactor = 0.5
                englishtext.leftAlignText()
            englishrow.addSpacer()

    return englishtext;
}

function displayKana(kana,vertstack) {
    const kanarow = vertstack.addStack()
        kanarow.addSpacer()
        const kanatext = kanarow.addText(kana)
            kanatext.font = new Font("hiraginoSans-W4",20)
            kanatext.lineLimit = 0
            kanatext.minimumScaleFactor = 0.5
            kanatext.leftAlignText()
        kanarow.addSpacer()
    
    return kanatext;
}

function displayCenterElement(element,horistack) {
    const row = horistack.addStack()
        row.addSpacer()
            row.addText(element)
        row.addSpacer()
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
// else {
//     displayHomeScreen()
// }
//display must switch depending on home or lock screen


function displayLockScreen() {
    switch (data.state) {
        case 1: {
            console.log("test1")
            const check = widget.addStack()
                check.centerAlignContent()

                check.addSpacer()
                    displayKanji(kanji,check)
                check.addSpacer()
                    check.addButton("Show",{id:"Reveal"}).Font.semiboldSystemFont(10)
                check.addSpacer()
            break;
        }

        case 2: {
            console.log("test2")
            const sides = widget.addStack()
            //horizontal stacking
            sides.centerAlignContent()
            sides.addSpacer()
            
            const answer = sides.addStack()
                answer.layoutVertically()
                answer.centerAlignContent()

                answer.addSpacer()
                    displayKana(reading,answer)
                answer.addSpacer()
                    displayKanji(kanji,answer)
                answer.addSpacer()
                    displayEnglish(english,answer)
                answer.addSpacer()
            
            sides.addSpacer(10)

            //take feedback using buttons
            const feedback = sides.addStack()
                feedback.layoutVertically()
                feedback.centerAlignContent()

                feedback.addSpacer()
                    feedback.addButton("✔️",{id:"Good"})
                feedback.addSpacer()
                    feedback.addButton("✖️",{id:"Bad"})
                feedback.addSpacer()
                

            
            sides.addSpacer()
            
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

                words.addSpacer()            
                    displayKana(kana,words) //KANJI
                words.addSpacer(5)
                    displayKanji(kanji,words) //ENGLISH
                words.addSpacer()

            sides.addSpacer(5)
            // words.backgroundColor = Color.green()

            const reading = sides.addStack()
                reading.layoutVertically()
                reading.centerAlignContent()
                
                reading.addSpacer()
                    displayEnglish(english.reading)
                reading.addSpacer()

            sides.addSpacer()
            // reading.backgroundColor = Color.green();
            break;
        }

    }
}


// function displayHomeScreen {
//     switch (data.state) {
//         case 1: {
//             console.log("test1")
//             const check = widget.addStack()
//                 check.layoutVertically()
//                 check.centerAlignContent()

//                 check.addSpacer()
//                     displayKanji(kanji,check)
//                 check.addSpacer()
//                     const row  = check.addStack()
//                     row.addSpacer()
//                         row.addButton("Reveal",{id:"Reveal"})
//                     row.addSpacer()
//                 check.addSpacer()
//             break;
//         }

//         case 2: {
//             console.log("test2")
//             const sides = widget.addStack()
//             //horizontal stacking
//             sides.centerAlignContent()
//             sides.addSpacer()
            
//             const answer = sides.addStack()
//                 answer.layoutVertically()
//                 answer.centerAlignContent()

//                 answer.addSpacer()
//                     displayKana(kunyomi,answer)
//                 answer.addSpacer()
//                     displayKana(onyomi,answer)
//                 answer.addSpacer()
//                     displayEnglish(english,answer)
//                 answer.addSpacer()
            
//             sides.addSpacer(10)

//             //take feedback using buttons
//             const feedback = sides.addStack()
//                 feedback.layoutVertically()
//                 feedback.centerAlignContent()

//                 feedback.addSpacer()
//                     feedback.addButton("✔️",{id:"Good"})
//                 feedback.addSpacer()
//                     feedback.addButton("✖️",{id:"Bad"})
//                 feedback.addSpacer()
//                     displayEnglish("1st appearance",feedback)
//                 feedback.addSpacer()
                

            
//             sides.addSpacer()
            
//             break;
//         }

//         case 3: {
//             console.log("test3")
//             const sides = widget.addStack()
//             //horizontal stacking
//             sides.centerAlignContent()
//             sides.addSpacer()

//             const words = sides.addStack()
//                 words.layoutVertically()
//                 words.centerAlignContent()

//                 words.addSpacer()            
//                     displayKanji(kanji,words) //KANJI
//                 words.addSpacer(5)
//                     displayEnglish(english,words) //ENGLISH
//                 words.addSpacer()

//             sides.addSpacer(10)
//             // words.backgroundColor = Color.green()

//             const reading = sides.addStack()
//                 reading.layoutVertically()
//                 reading.centerAlignContent()
                
//                 reading.addSpacer()
//                     displayKana(kunyomi,reading) //KUNYOMI
//                 reading.addSpacer()
//                     displayKana(onyomi,reading) //ONYOMI
//                 reading.addSpacer()

//             sides.addSpacer()
//             // reading.backgroundColor = Color.green();
//             break;
//         }

//     }
// }


Script.setWidget(widget)
Script.complete()