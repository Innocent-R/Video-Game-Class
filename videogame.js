//Video Game class with 4 properties and 3 methods


class VideoGame{
    constructor(gameYear, gameSize, gameColor, gameName){
        this.year = gameYear
        this.size = gameSize
        this.color = gameColor
        this.name = gameName
    }
    start(){
        alert('PLAY')
    }
    click(){
        alert('TIK TIK TIK TIK')
    }
    score(){
        alert('GOOOOAAAL')
    }
}
 
let playStation = new VideoGame( '2026', 'medium', 'black', 'PS26')
playStation.start()
playStation.click()
playStation.score()
