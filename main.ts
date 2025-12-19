input.onPinPressed(TouchPin.P0, function () {
    basic.showString("processing")
    avancerreculer()
})
function avancerreculer () {
    pos_depart = pos_arrivé
    mesurer_dist()
    while (pos_arrivé <= 5) {
        maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Forward, 100)
        mesurer_dist()
    }
    if (pos_arrivé >= 5) {
        while (pos_arrivé < pos_depart) {
            maqueenPlusV2.controlMotor(maqueenPlusV2.MyEnumMotor.AllMotor, maqueenPlusV2.MyEnumDir.Backward, 100)
            mesurer_dist()
        }
    }
}
function mesurer_dist () {
    pos_arrivé += maqueenPlusV2.readUltrasonic(DigitalPin.P13, DigitalPin.P14)
}
let pos_arrivé = 0
let pos_depart = 0
pos_depart = 0
pos_arrivé = 0
basic.showString("Waiting signal")
basic.forever(function () {
	
})
