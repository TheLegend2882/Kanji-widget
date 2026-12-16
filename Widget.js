// code that displays the widget using the scriptable app on ios
// @ts-check

// structure:
// json to keep all kanji
// json to remember which kanji is currently selected and its state


//to do:
//build the json for storing kanji
//write code for refreshing


const kanji = "海"
const kunyomi = "うみ"
const onyomi = "カイ"
const english = "Ocean"

// #region import files 
    const fm = FileManager.local()
    const path = fm.joinPath(fm.documentsDirectory(),"state.json")
    // fm.writeString(path,JSON.stringify({"state":2}))

    const state = JSON.parse(fm.readString(path)).state
// #endregion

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
                englishtext.lineLimit = 0
                englishtext.minimumScaleFactor = 0.5
                englishtext.font = Font.semiboldSystemFont(10)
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


if (args.widgetAction?.id === "Reveal") {
    fm.writeString(path,JSON.stringify({"state":2}))
}
else if (args.widgetAction?.id === "Good") {
    fm.writeString(path,JSON.stringify({"state":3}))
    //code to update frequency
}
else if (args.widgetAction?.id === "Bad") {
    fm.writeString(path,JSON.stringify({"state":3}))
    //code to update frequency
}


const widget = new ListWidget();



switch (state) {
    case 1: {
        displayKanji(kanji,widget)
        console.log("test1")
        widget.addButton("Reveal",{id:"Reveal"})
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
                displayKana(kunyomi,answer)
            answer.addSpacer()
                displayKana(onyomi,answer)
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
                displayKanji(kanji,words) //KANJI
            words.addSpacer(5)
                displayEnglish(english,words) //ENGLISH
            words.addSpacer()

        sides.addSpacer(10)
        // words.backgroundColor = Color.green()

        const reading = sides.addStack()
            reading.layoutVertically()
            reading.centerAlignContent()
            
            reading.addSpacer()
                displayKana(kunyomi,reading) //KUNYOMI
            reading.addSpacer()
                displayKana(onyomi,reading) //ONYOMI
            reading.addSpacer()

        sides.addSpacer()
        // reading.backgroundColor = Color.green();
        break;
    }

}





Script.setWidget(widget)
Script.complete()