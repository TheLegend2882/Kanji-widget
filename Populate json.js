
const fm = FileManager.local()
const path = fm.joinPath(fm.documentsDirectory(),"kanji.json")

function checkData () {
    console.log(JSON.parse(fm.readString(path)))
}

//adds new entries to existing JSON
function writeData() {
    const kanjiList = JSON.parse(fm.readString(path))

    if (kanjiList.fresh.length!=0) {
        console.log(`There are still ${kanjiList.fresh.length} unseen Kanji. Aborting new additions.`)
        return
    }
    else {
        console.log(`No unseen kanji left, added ${newData.length} new kanji`)
        kanjiList.fresh = newData
        fm.writeString(path,JSON.stringify(kanjiList))
    }
}

//REMOVES ALL EXISTING DATA
function nukeData() {
    fm.writeString(path,JSON.stringify(resetData))
    console.log(`Nuked existing data and replaced with ${resetData.fresh.length} entries`)
}

//format: array of only kanji entries (dictionaries)
// newData = []


//format: entire json dictionary including overview stats
// resetData = 



writeData()
// nukeData()
// checkData()