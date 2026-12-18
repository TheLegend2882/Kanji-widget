function writeData() {
    const fm = FileManager.local()
    const path = fm.joinPath(fm.documentsDirectory(),"kanji.json")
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

// newData = {}

writeData()
