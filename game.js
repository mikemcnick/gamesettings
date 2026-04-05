const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    scene: [WildWest, Jungle, Ocean, NightSky, RainCity]
};

const game = new Phaser.Game(config);

// 🌵 Scene 1: Wild West
function WildWest() {
    Phaser.Scene.call(this, { key: 'WildWest' });
}
WildWest.prototype = Object.create(Phaser.Scene.prototype);

WildWest.prototype.create = function () {
    this.cameras.main.setBackgroundColor('#d2b48c');

    this.add.text(250, 250, 'Wild West 🌵\nPress SPACE', {
        fontSize: '32px',
        fill: '#000',
        align: 'center'
    });

    this.input.keyboard.on('keydown-SPACE', () => {
        this.sceneTransition('Jungle');
    });
};

WildWest.prototype.sceneTransition = function (nextScene) {
    this.cameras.main.fade(500, 0, 0, 0);
    this.time.delayedCall(500, () => {
        this.scene.start(nextScene);
    });
};

// 🌴 Scene 2: Jungle
function Jungle() {
    Phaser.Scene.call(this, { key: 'Jungle' });
}
Jungle.prototype = Object.create(Phaser.Scene.prototype);

Jungle.prototype.create = function () {
    this.cameras.main.setBackgroundColor('#228B22');

    this.add.text(250, 250, 'Jungle 🌴\nPress SPACE', {
        fontSize: '32px',
        fill: '#fff',
        align: 'center'
    });

    this.input.keyboard.on('keydown-SPACE', () => {
        this.sceneTransition('Ocean');
    });
};

Jungle.prototype.sceneTransition = WildWest.prototype.sceneTransition;

// 🌊 Scene 3: Ocean
function Ocean() {
    Phaser.Scene.call(this, { key: 'Ocean' });
}
Ocean.prototype = Object.create(Phaser.Scene.prototype);

Ocean.prototype.create = function () {
    this.cameras.main.setBackgroundColor('#1E90FF');

    this.add.text(250, 250, 'Under the Sea 🌊\nPress SPACE', {
        fontSize: '32px',
        fill: '#fff',
        align: 'center'
    });

    this.input.keyboard.on('keydown-SPACE', () => {
        this.sceneTransition('NightSky');
    });
};

Ocean.prototype.sceneTransition = WildWest.prototype.sceneTransition;

// 🌌 Scene 4: Night Sky
function NightSky() {
    Phaser.Scene.call(this, { key: 'NightSky' });
}
NightSky.prototype = Object.create(Phaser.Scene.prototype);

NightSky.prototype.create = function () {
    this.cameras.main.setBackgroundColor('#000022');

    this.add.text(250, 250, 'Night Sky 🌌\nPress SPACE', {
        fontSize: '32px',
        fill: '#fff',
        align: 'center'
    });

    this.input.keyboard.on('keydown-SPACE', () => {
        this.sceneTransition('RainCity');
    });
};

NightSky.prototype.sceneTransition = WildWest.prototype.sceneTransition;

// 🌧️ Scene 5: Rainy City
function RainCity() {
    Phaser.Scene.call(this, { key: 'RainCity' });
}
RainCity.prototype = Object.create(Phaser.Scene.prototype);

RainCity.prototype.create = function () {
    this.cameras.main.setBackgroundColor('#555555');

    this.add.text(250, 250, 'Rainy City 🌧️\nPress SPACE to Restart', {
        fontSize: '32px',
        fill: '#fff',
        align: 'center'
    });

    this.input.keyboard.on('keydown-SPACE', () => {
        this.sceneTransition('WildWest');
    });
};

RainCity.prototype.sceneTransition = WildWest.prototype.sceneTransition;