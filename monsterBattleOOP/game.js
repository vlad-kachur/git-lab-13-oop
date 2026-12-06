// Гра «Битва з монстром» на класах (переробка ЛР №13)

// Спільний клас для всіх учасників битви
class Character {
  // Здоров'я приватне: ззовні його можна лише прочитати
  #health;

  constructor(name, health, attackPower) {
    this.name = name;
    this.attackPower = attackPower;
    this.#health = health;
  }

  get health() {
    return this.#health;
  }

  isAlive() {
    return this.#health > 0;
  }

  // Отримати шкоду; здоров'я не опускається нижче нуля
  takeDamage(damage) {
    this.#health = Math.max(0, this.#health - damage);
  }

  // Відновити здоров'я (використовують нащадки)
  restore(points) {
    this.#health += points;
  }

  // Удар по іншому персонажу
  attack(target) {
    target.takeDamage(this.attackPower);
    console.log(`${this.name} б'є на ${this.attackPower}. ${target.name}: ${target.health} HP`);
  }

  showStatus() {
    console.log(`[${this.name}: ${this.health} HP]`);
  }
}

class Player extends Character {
  static MEDKIT_POWER = 25;
  static DANGER_LEVEL = 60;

  constructor(name, inventory) {
    super(name, 100, 20);
    this.inventory = inventory;
  }

  showInventory() {
    console.log(`Інвентар (${this.inventory.length}): ${this.inventory.join(", ")}`);
  }

  hasItem(item) {
    return this.inventory.includes(item);
  }

  // Лікуватися варто, коли здоров'я мало і аптечка ще є
  shouldHeal() {
    return this.isAlive() && this.health < Player.DANGER_LEVEL && this.hasItem("аптечка");
  }

  useMedkit() {
    this.inventory.splice(this.inventory.indexOf("аптечка"), 1);
    this.restore(Player.MEDKIT_POWER);
    console.log(`${this.name} відкриває аптечку: +${Player.MEDKIT_POWER} HP, тепер ${this.health} HP`);
  }
}

class Monster extends Character {
  constructor(name) {
    super(name, 80, 15);
  }
}

// Битва двох персонажів; повертає кількість зіграних раундів
function fight(player, monster) {
  let round = 0;

  while (player.isAlive() && monster.isAlive()) {
    round++;
    console.log(`\nРаунд ${round}`);

    player.attack(monster);

    if (!monster.isAlive()) {
      break;
    }

    monster.attack(player);

    if (player.shouldHeal()) {
      player.useMedkit();
    }
  }

  return round;
}

// ---------- Запуск гри ----------

const player = new Player("Лицар Влад", ["сокира", "оберіг", "аптечка"]);
const monster = new Monster("Болотяний троль");

console.log("=== БИТВА З МОНСТРОМ (ООП) ===");
player.showStatus();
monster.showStatus();
player.showInventory();

const rounds = fight(player, monster);

console.log("\n=== КІНЕЦЬ БИТВИ ===");
player.showStatus();
monster.showStatus();

if (player.isAlive()) {
  console.log(`Перемога! ${player.name} здолав монстра. Раундів зіграно: ${rounds}.`);
} else {
  console.log(`Поразка. ${monster.name} виявився сильнішим.`);
}
