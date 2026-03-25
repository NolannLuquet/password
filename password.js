"use strict";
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
const passwordInput = document.getElementById("passwordInput");
const checkButton = document.getElementById("check-btn");
const strengthDisplay = document.getElementById("strength-display");
function evaluatePassword(password) {
    let hasUppercase = false;
    let hasLowercase = false;
    let hasNumber = false;
    let hasSpecialChar = false;
    for (let i = 0; i < password.length; i++) {
        let char = password[i];
        if (char >= "A" && char <= "Z") {
            hasUppercase = true;
        }
        else if (char >= "a" && char <= "z") {
            hasLowercase = true;
        }
        else if (char >= "0" && char <= "9") {
            hasNumber = true;
        }
        else {
            hasSpecialChar = true;
        }
    }
    let length = password.length;
    if (length < 8) {
        return "weak";
    }
    if (length >= 8 && length <= 12 && hasUppercase && hasLowercase) {
        return "medium";
    }
    if (length >= 12 &&
        hasUppercase &&
        hasLowercase &&
        hasNumber &&
        hasSpecialChar) {
        return "strong";
    }
    return "weak";
}
function updateDisplay(strength) {
    strengthDisplay.classList.remove("weak");
    strengthDisplay.classList.remove("medium");
    strengthDisplay.classList.remove("strong");
    if (strength === "weak") {
        strengthDisplay.textContent = "Faible";
        strengthDisplay.classList.add("weak");
    }
    else if (strength === "medium") {
        strengthDisplay.textContent = "Moyen";
        strengthDisplay.classList.add("medium");
    }
    else if (strength === "strong") {
        strengthDisplay.textContent = "Fort";
        strengthDisplay.classList.add("strong");
    }
}
checkButton.addEventListener("click", function () {
    let password = passwordInput.value;
    let result = evaluatePassword(password);
    updateDisplay(result);
});
