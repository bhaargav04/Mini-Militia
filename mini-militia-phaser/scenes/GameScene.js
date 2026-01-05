class GameScene extends Phaser.Scene {

  constructor() {
    super({ key: 'GameScene' });
  }

  preload() {
    this.load.image('player', 'assets/player/player.png');
    this.load.image('bullet', 'assets/weapons/bullet.png');
  }

  create() {
    this.player = this.physics.add.sprite(200, 300, 'player');
    this.player.setCollideWorldBounds(true);

    this.cursors = this.input.keyboard.createCursorKeys();

    this.jetFuel = 100;
    this.maxFuel = 100;

    this.bullets = this.physics.add.group({
      defaultKey: 'bullet',
      maxSize: 30
    });

    this.input.on('pointerdown', this.shoot, this);
  }

  shoot(pointer) {
    const bullet = this.bullets.get(this.player.x, this.player.y);
    if (!bullet) return;

    bullet.setActive(true);
    bullet.setVisible(true);
    bullet.body.allowGravity = false;

    const dir = pointer.x > this.player.x ? 1 : -1;
    bullet.setVelocityX(600 * dir);
  }

  update() {
    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-200);
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(200);
    } else {
      this.player.setVelocityX(0);
    }

    if (this.cursors.up.isDown && this.jetFuel > 0) {
      this.player.setVelocityY(-250);
      this.jetFuel -= 0.5;
    }

    if (this.player.body.onFloor()) {
      this.jetFuel = Math.min(this.jetFuel + 1, this.maxFuel);
    }
  }
}
