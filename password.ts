/*

À partir de l'HTML fourni, construire une logique de vérificateur de mot de passe qui :
- Récupère le mot de passe entré depuis le champ "passwordInput"
- Évalue la force du mot de passe selon sa longueur :
    - Si longueur < 8  → "Faible 🔓"
    - Si longueur de 8 à 12 et contient au moins une majuscule et une minuscule → "Moyen 🔒"
    - Si longueur >= 12 et contient au moins une majuscule, une minuscule, 
        un nombre et un caractère spécial → "Fort 🔐"
- Affiche la force dans la div "strength-display"
- Ajoute la classe CSS correspondante à la div "strength-display" :
    - "weak" pour faible, "medium" pour moyen, "strong" pour fort
    - En pensant à retirer les autres classes de force si elles étaient présentes

*/


const passwordInput = document.getElementById("passwordInput") as HTMLInputElement;
const checkButton = document.getElementById("check-btn") as HTMLButtonElement;
const strengthDisplay = document.getElementById("strength-display") as HTMLDivElement;

function evaluatePassword(password: string): string {
  let hasUppercase: boolean = false;
  let hasLowercase: boolean = false;
  let hasNumber: boolean = false;
  let hasSpecialChar: boolean = false;

  for (let i = 0; i < password.length; i++) {
    let char: string = password[i];

    if (char >= "A" && char <= "Z") {
      hasUppercase = true;
    } else if (char >= "a" && char <= "z") {
      hasLowercase = true;
    } else if (char >= "0" && char <= "9") {
      hasNumber = true;
    } else {
      hasSpecialChar = true;
    }
  }

  let length: number = password.length;

  if (length < 8) {
    return "weak";
  }

  if (length >= 8 && length <= 12 && hasUppercase && hasLowercase) {
    return "medium";
  }

  if (
    length >= 12 &&
    hasUppercase &&
    hasLowercase &&
    hasNumber &&
    hasSpecialChar
  ) {
    return "strong";
  }

  return "weak";
}

function updateDisplay(strength: string): void {
  strengthDisplay.classList.remove("weak");
  strengthDisplay.classList.remove("medium");
  strengthDisplay.classList.remove("strong");

  if (strength === "weak") {
    strengthDisplay.textContent = "Faible";
    strengthDisplay.classList.add("weak");  
  } else if (strength === "medium") {
    strengthDisplay.textContent = "Moyen";
    strengthDisplay.classList.add("medium");
  } else if (strength === "strong") {
    strengthDisplay.textContent = "Fort";
    strengthDisplay.classList.add("strong");
  }
}


checkButton.addEventListener("click", function (): void {
  let password: string = passwordInput.value;
  let result: string = evaluatePassword(password);
  updateDisplay(result);
});