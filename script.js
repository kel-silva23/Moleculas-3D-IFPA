let viewer = $3Dmol.createViewer("viewer", {
    backgroundColor: "white"
});
console.log("JS FUNCIONANDO");
let atomos = [];
let selecionado = null; 
let configAtomos = {
    "H":  { cor: "white",  tamanho: 0.4 },
    "O":  { cor: "red",    tamanho: 0.5 },
    "C":  { cor: "black",  tamanho: 0.8 },
    "N":  { cor: "blue",   tamanho: 0.6 },
    "Cl": { cor: "green",  tamanho: 0.7 },
    "Na": { cor: "purple", tamanho: 0.9 },
    "Ca": { cor: "orange", tamanho: 1.0 },
    "S":  { cor: "yellow", tamanho: 0.7 },
    "P":  { cor: "orange", tamanho: 0.7 }
};


function posicaoValida(x, y, z) {

    for (let a of atomos) {
        let dx = a.x - x;
        let dy = a.y - y;
        let dz = a.z - z;

        let distancia = Math.sqrt(dx*dx + dy*dy + dz*dz);

        if (distancia < 1.5) {
            return false;
        }
    }

    return true;
}

// banco de dados simples
let plantas = {
    "hortelã": {
        nome: "Hortelã- mentha spicata",
        finalidade: "Auxilia na digestão, possui efeito refrescante, ajuda no alívio de náuseas e desconfortos estomacais", 
        moleculas:[{
             nome: "Mentol",
        cid: 1254
        },
        {
             nome: "Mentona",
            cid: 26447
        } ] },

    "gengibre": {
        nome: "Gengibre-Zingiber officinale",
        finalidade: "Anti-inflamatório natural, auxilia contra náuseas, dores musculares, gripe e problemas digestivos",
        moleculas:[{
            nome: "Gingerol",
        cid: 442793
        }] },

    "tamaquare": {
        nome: "Tamaquaré- varias de regiões",
        finalidade: "Utilizado popularmente no combate a inflamações, dores e problemas respiratórios",
        moleculas: [{
                nome: "Quercetina",
                cid: 5280343
            },
            {
                nome: "Ácido Gálico",
                cid: 370
            } ]  },

     "andiroba": {
        nome: "Andiroba- Carapa guianensis",
       finalidade: "Anti-inflamatória, repelente natural, auxilia em dores musculares, picadas de insetos e cicatrização",
        moleculas: [
            {
                nome: "Gedunina",
                cid: 10212
            },
            {
                nome: "Ácido Oleico",
                cid: 445639
            }
        ]
    },

    "babosa": {
        nome: "Babosa- Aloe vera",
          finalidade: "Cicatrizante, hidratante, auxilia em queimaduras, irritações da pele e regeneração celular",
        moleculas: [{
                nome: "Aloína",
                cid: 12305761
            },{
                nome: "Aloe-emodina",
                cid: 10207
            }] },

     "juca": {
        nome: "Jucá-Libidibia ferrea",
        finalidade: "Auxilia na cicatrização, combate inflamações e possui ação antioxidante",
        moleculas: [
            {
                nome: "Ácido Gálico",
                cid: 370
            },
            {
                nome: "Quercetina",
                cid: 5280343
            }
        ]
    },

    "limao": {
        nome: "Limão-Citrus limon",
         finalidade: "Rico em vitamina C, antioxidante natural, fortalece a imunidade e auxilia na digestão",
        moleculas: [
            {
                nome: "Limoneno",
                cid: 440917
            },
            {
                nome: "Ácido Ascórbico",
                cid: 54670067
            }
        ]
    },

      "acaizeiro": {
        nome: "Açaizeiro- Euterpe oleracea",
         finalidade: "Antioxidante natural, energético, auxilia na circulação sanguínea e combate radicais livres",
        moleculas: [
            {
                nome: "Cianidina-3-glicosídeo",
                cid: 12303219
            },
            {
                nome: "Ácido Oleico",
                cid: 445639
            }
        ]
    },
//nao ta aparecendo a segunda moleculas do capim marinho 
   "capim marinho": {
    nome: "Capim Marinho- Halodule wrightii",
    finalidade: "Importante para equilíbrio ecológico marinho, proteção da biodiversidade e produção de compostos fenólicos",
    moleculas: [
        {
            nome: "Ácido Ferúlico",
            cid: 445858
        },
        {
            nome: "Lignina",
            cid: 398089748
        }
    ]
},

"algodao": {
    nome: "Algodão- Gossypium hirsutum",
    finalidade: "Produção de fibras têxteis, fonte de celulose e compostos antioxidantes naturais",
    moleculas: [
        {
            nome: "Gossipol",
            cid: 3503
        },
        {
            nome: "Celulose",
            cid: 5462328
        }
    ]
},

"pirarucu": {
    nome: "Pirarucu- Arapaima gigas",
    finalidade: "Fonte de proteínas, ômega-3 e nutrientes importantes para saúde cardiovascular e muscular",
    moleculas: [
        {
            nome: "DHA",
            cid: 445580
        },
        {
            nome: "EPA",
            cid: 446284
        }
    ]
},

"priprioca": {
    nome: "Priprioca- Cyperus articulatus",
    finalidade: "Uso aromático e relaxante, muito utilizada na perfumaria amazônica e em óleos essenciais",
    moleculas: [
        {
            nome: "Rotundona",
            cid: 6450947
        },
        {
            nome: "Cypereno",
            cid: 6432585
        }
    ]
},

"cravo da india": {
    nome: "Cravo da Índia- Syzygium aromaticum",
    finalidade: "Antisséptico natural, analgésico, auxilia em dores de dente, inflamações e combate micro-organismos",
    moleculas: [
        {
            nome: "Eugenol",
            cid: 3314
        },
        {
            nome: "Cariofileno",
            cid: 5281515
        }
    ]
},

"urucum": {
    nome: "Urucum- Bixa orellana",
    finalidade: "Corante natural rico em antioxidantes, utilizado na alimentação, cosmética e medicina popular",
    moleculas: [
        {
            nome: "Bixina",
            cid: 5281226
        },
        {
            nome: "Norbixina",
            cid: 5281247
        }
    ]
},

"mandioca": {
    nome: "Mandioca- Manihot esculenta",
    finalidade: "Fonte de energia alimentar, rica em carboidratos e importante na alimentação amazônica",
    moleculas: [
        {
            nome: "Linamarina",
            cid: 18666
        },
        {
            nome: "Lotaustralina",
            cid: 123154
        }
    ]
},

   "copaiba": {
    nome: "Copaíba- Copaifera langsdorffii",
    finalidade: "Anti-inflamatória, cicatrizante, auxilia em dores, infecções e problemas de pele",
    moleculas: [
        {
            nome: "Beta-cariofileno",
            cid: 5281515
        },
        {
            nome: "Ácido Copálico",
            cid: 6440947
        }
    ]
},

"jambu": {
    nome: "Jambu- Acmella oleracea",
    finalidade: "Anestésico natural, anti-inflamatório, provoca sensação de dormência e é usado na culinária amazônica",
    moleculas: [
        {
            nome: "Espilantol",
            cid: 5318517
        },
        {
            nome: "Beta-cariofileno",
            cid: 5281515
        }
    ]
},

"castanheira do para": {
    nome: "Castanheira-do-Pará- Bertholletia excelsa",
    finalidade: "Fonte de selênio, antioxidantes e gorduras saudáveis, auxiliando no funcionamento do organismo",
    moleculas: [
        {
            nome: "Ácido Oleico",
            cid: 445639
        },
        {
            nome: "Vitamina E",
            cid: 14985
        }
    ]
},

"cumaru": {
    nome: "Cumaru- Dipteryx odorata",
    finalidade: "Uso aromático e medicinal, utilizado em perfumes, essências e preparados tradicionais",
    moleculas: [
        {
            nome: "Cumarina",
            cid: 323
        },
        {
            nome: "Vanilina",
            cid: 1183
        }
    ]
},

"muruci": {
    nome: "Muruci- Byrsonima crassifolia",
    finalidade: "Antioxidante natural, nutritivo, rico em vitaminas e compostos aromáticos",
    moleculas: [
        {
            nome: "Linalol",
            cid: 6549
        },
        {
            nome: "Quercetina",
            cid: 5280343
        }
    ]
},

"bacuri": {
    nome: "Bacuri- Platonia insignis",
    finalidade: "Cicatrizante, antioxidante e utilizado tradicionalmente para cuidados da pele",
    moleculas: [
        {
            nome: "Garcinol",
            cid: 6442238
        },
        {
            nome: "Limoneno",
            cid: 440917
        }
    ]
},

"tucuma": {
    nome: "Tucumã- Astrocaryum vulgare",
    finalidade: "Fonte de vitamina A, antioxidantes e gorduras saudáveis importantes para visão e imunidade",
    moleculas: [
        {
            nome: "Beta-caroteno",
            cid: 5280489
        },
        {
            nome: "Ácido Oleico",
            cid: 445639
        }
    ]
},

"tapereba": {
    nome: "Taperebá- Spondias mombin",
    finalidade: "Rico em vitamina C e antioxidantes, auxilia no fortalecimento da imunidade",
    moleculas: [
        {
            nome: "Ácido Cítrico",
            cid: 311
        },
        {
            nome: "Vitamina C",
            cid: 54670067
        }
    ]
},

"puxuri": {
    nome: "Puxuri- Licaria puchury-major",
    finalidade: "Uso aromático e medicinal, empregado em infusões, óleos e preparados tradicionais amazônicos",
    moleculas: [
        {
            nome: "Safrol",
            cid: 5144
        },
        {
            nome: "Eugenol",
            cid: 3314
        }
    ]
},

"uxi roxo": {
    nome: "Uxi-roxo- Endopleura uchi",
    finalidade: "Utilizado popularmente no combate a inflamações e em tratamentos tradicionais",
    moleculas: [
        {
            nome: "Bergenina",
            cid: 72707
        },
        {
            nome: "Quercetina",
            cid: 5280343
        }
    ]
},

"camu camu": {
    nome: "Camu-camu- Myrciaria dubia",
    finalidade: "Extremamente rico em vitamina C e antioxidantes, auxiliando no fortalecimento imunológico",
    moleculas: [
        {
            nome: "Ácido Ascórbico",
            cid: 54670067
        },
        {
            nome: "Quercetina",
            cid: 5280343
        }
    ]
},

"ipe roxo": {
    nome: "Ipê-roxo- Handroanthus impetiginosus",
    finalidade: "Utilizado tradicionalmente contra inflamações e em preparados medicinais naturais",
    moleculas: [
        {
            nome: "Lapachol",
            cid: 3883
        },
        {
            nome: "Beta-lapachona",
            cid: 3884
        }
    ]
},

"amapa": {
    nome: "Amapá- Parahancornia amapa",
    finalidade: "Utilizado popularmente para fortalecimento respiratório e energético",
    moleculas: [
        {
            nome: "Lupeol",
            cid: 259846
        },
        {
            nome: "Beta-sitosterol",
            cid: 222284
        }
    ]
},

"catinga mulata": {
    nome: "Catinga-de-mulata- Aeollanthus suaveolens",
    finalidade: "Calmante natural, aromática, utilizada para relaxamento e em chás tradicionais",
    moleculas: [
        {
            nome: "Citral",
            cid: 638011
        },
        {
            nome: "Linalol",
            cid: 6549
        }
    ]
}
        
};

function buscarPlanta() {
    let input = document.getElementById("inputPlanta").value.toLowerCase();

    if (plantas[input]) {
        let dados = plantas[input];

        document.getElementById("nomePlanta").innerText = "Nome da planta: " + dados.nome;
        document.getElementById("Caracteristicas").innerText ="Função: " + dados.finalidade;
        document.getElementById("nomeMolecula").innerText ="Escolha a molécula que deseja ver:";
        
        let area = document.getElementById("botoesMoleculas");

area.innerHTML = "";

dados.moleculas.forEach(m => {

    let botao = document.createElement("button");

    botao.innerText = m.nome;

    botao.onclick = function() {
        carregarMolecula(m.cid);
    };

    area.appendChild(botao);
});

    } else {
        document.getElementById("nomePlanta").innerText = "Planta não encontrada 😢";
        document.getElementById("nomeMolecula").innerText = "";
        viewer.clear();
    }
}

function carregarMolecula(cid) {

    viewer.clear();

    $3Dmol.download("cid:" + cid, viewer, {}, function() {

        viewer.setStyle({}, {stick:{}});

        viewer.zoomTo();
        viewer.render();
    });
}

function adicionarAtomo(tipo) {

document.getElementById("infoAtomo").innerText =
    `Átomo: ${tipo} | Ligações: ${
        tipo === "H" ? 1 :
        tipo === "O" ? 2 :
        tipo === "C" ? 4 :
        tipo === "N" ? 3 :
        tipo === "Cl" ? 1 :
        tipo === "Na" ? 1 :
        tipo === "Ca" ? 2 :
        tipo === "S" ? 2 :
        tipo === "P" ? 3 : "?"
    }`;

 let config = configAtomos[tipo] || { cor: "gray", tamanho: 0.5 };

let cor = config.cor;
let tamanho = config.tamanho;
    
   // POSIÇÃO DO ÁTOMO
    let x = Math.random() * 10 - 5;
    let y = Math.random() * 10 - 5;
    let z = Math.random() * 10 - 5;

    let atomo = {
        tipo,
        x,
        y,
        z
    };

    let esfera = viewer.addSphere({
        center: {x, y, z},
        radius: tamanho,
        color: cor,
        clickable: true,

        callback: function() {

            console.log("CLICOU ÁTOMO");

            if (selecionado === null) {

                selecionado = atomo;
                console.log("Selecionado");

            } else {

                if (selecionado !== atomo) {

                    viewer.addCylinder({
                        start: {x: selecionado.x, y: selecionado.y, z: selecionado.z},
                        end: {x: atomo.x, y: atomo.y, z: atomo.z},
                        radius: 0.2,
                        color: "gray"
                    });

                    console.log("Ligação criada");
                }

                selecionado = null;
                viewer.render();
            }
        }
    });

    atomo.esfera = esfera;

    atomos.push(atomo);

    viewer.render();
}

function podeLigar(atomo) {
    const limites = {
        "H": 1,
        "O": 2,
        "C": 4,
        "N": 3,
        "Cl": 1,
        "Na": 1,
        "Ca": 2
    };
    return atomo.ligacoes < limites[atomo.tipo];
}

function limparTudo() {
    viewer.clear();     // apaga tudo do 3D
    viewer.render();    // atualiza tela
    atomos = [];        // zera lista de átomos
}

let selecionados = [];

viewer.setClickable({}, true, function(atom, viewer, event, container) {

    if (!atom) return;

    console.log("CLICOU ÁTOMO");

    if (selecionados.includes(atom)) return;

    selecionados.push(atom);

    console.log("Selecionados:", selecionados);
});

console.log("NOVO SISTEMA ATIVO");