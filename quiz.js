
        
        const questions = [
    {
        texte: "Quel animal a le plus long cou ?",
        reponses: ["La girafe", "Le serpent", "Le dinosaure", "La personne qui regarde son téléphone"],
        bonneReponse: "La girafe"
    },
    {
        texte: "Combien de dents a un adulte normalement ?",
        reponses: ["28", "32", "36", "Autant que de jours dans le mois"],
        bonneReponse: "32"
    },
    {
        texte: "Quel est l'endroit le plus froid sur Terre ?",
        reponses: ["Le pôle Nord", "Le pôle Sud", "Le congélateur", "Le cœur de mon ex"],
        bonneReponse: "Le pôle Sud"
    },
    {
        texte: "Combien de temps met la lumière du Soleil pour arriver sur Terre ?",
        reponses: ["8 minutes", "8 heures", "8 jours", "Le temps de dire 'soleil'"],
        bonneReponse: "8 minutes"
    },
    {
        texte: "Quel est l'animal qui a le plus de dents ?",
        reponses: ["Le requin", "L'escargot", "Le crocodile", "Ma grand-mère avec son dentier"],
        bonneReponse: "L'escargot"
    },
    {
        texte: "Pourquoi les canards n'ont-ils pas d'amis ?",
        reponses: ["Parce qu'ils sont canards", "Parce qu'ils font coin-coin", "Parce que les autres animaux ne les comprennent pas", "Parce qu'ils sont toujours dans leur coin"],
        bonneReponse: "Parce qu'ils sont toujours dans leur coin"
    },
    {
        texte: "Quel est le comble pour un poisson rouge ?",
        reponses: ["Avoir les yeux rouges", "Perdre la mémoire", "Tourner en rond", "Se faire poissonner"],
        bonneReponse: "Tourner en rond"
    }
];
        let indexQuestion = 0;
        let score = 0;
        
        function updateScoreDisplay() {
            document.getElementById("scoreDisplay").innerText = `${score}/${questions.length}`;
        }
        
        function showQuestion() {
            let currentQuestion = questions[indexQuestion];
            document.getElementById("question").innerText = currentQuestion.texte;
            
            let reponsesDiv = document.getElementById("reponses");
            reponsesDiv.innerHTML = "";
            
            currentQuestion.reponses.forEach(reponse => {
                let button = document.createElement("button");
                button.innerText = reponse;
                reponsesDiv.appendChild(button);
                
                button.onclick = () => {
                    if(reponse === currentQuestion.bonneReponse) {
                        button.style.backgroundColor = "green";
                        button.style.color = "white";
                        score++;
                    } else {
                        button.style.backgroundColor = "red";
                        button.style.color = "white";
                        
                        // Montrer la bonne réponse aussi
                        let allButtons = reponsesDiv.querySelectorAll("button");
                        allButtons.forEach(btn => {
                            if(btn.innerText === currentQuestion.bonneReponse) {
                                btn.style.backgroundColor = "green";
                                btn.style.color = "white";
                            }
                        });
                    }
                    
                    let buttons = reponsesDiv.querySelectorAll("button");
                    buttons.forEach(b => b.disabled = true);
                    document.getElementById("suivant").style.display = "block";
                    updateScoreDisplay();
                };
            });
            
            document.getElementById("suivant").onclick = () => {
                indexQuestion++;
                if(indexQuestion < questions.length) {
                    showQuestion();
                } else {
                    document.getElementById("question").innerText = `Quiz terminé ! Votre score : ${score}/${questions.length}`;
                    document.getElementById("reponses").innerHTML = "";
                    document.getElementById("suivant").style.display = "none";
                }
                document.getElementById("suivant").style.display = "none";
            };
            
            document.getElementById("suivant").style.display = "none";
            updateScoreDisplay();
        }
        
        showQuestion();