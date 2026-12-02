/*=========================================
		 IMPORTS 
==========================================*/
import { CentralImagens } from './ObjetosDeDados/BancoDeimagens.js';
import { state } from './VariaviesList/Variaveis.js';
import { DadosMobsCards } from './ObjetosDeDados/BancoInfosCartas.js';
import { CentralSkills } from './ObjetosDeDados/BancoDeSkills.js';

import { MontarDeckEnimigo } from './IA_Combate/IA.js';
import './Animacoes/Animacoes.js';
import { IndicadorDanoPx } from './Animacoes/Animacoes.js';
import { CartasEmCampoStatus, EfeitosTodosEmCampo } from './ObjetosDeDados/CartasEmCampoSts.js';

//import { PlayerInfos } from '../PlayerInfos.js';
import { PlyerAtacar, PlyerDefender, PlyerSkills, PlyerItems, PlyerStatus, controleEnergia } from './PlayerCombate/Player.js';

/*=========================================
		 VARIAVEIS 
==========================================*/
let numero;
let colocaremCampo = "nao";
let CartaAserExcluida;
let cartaSelecionada = '';
let abaAtivaPerfil = "doBot";
let Turnos = 1;
let VezdeQuem = 'Player';
/*=========================================
		 OBJETOS e ARRAYS
==========================================*/
window.DecksMobs = {
	Goblins: ['GoblinGuerreiro', 'GoblinArcher', 'GoblinLancer', 'GoblinMage']
};
window.cartasEMaos = [];
window.tabuleiroP = ['', '', '', '', '', '', '', '', ''];
window.tabuleiroPE = [
	['', '', ''],
	['', '', ''],
	['', '', ''],
];

/*=========================================
		FUNÇÕES GERAIS
==========================================*/
window.iniciarCombate = function(){
	MontarDeckEnimigo(); 
	CicloCartas(); 
	mudarTela('TelaBatalha');
}
window.AplicarEfeito = function(posicao, NomeCarta, slot, carta){
	//console.log(`posicao: ${posicao} nome: ${NomedaCarta}`)
	let tipoDoBuff = DadosMobsCards.Player[PersonagemEscolhido][NomeCarta].tipo;
	let nomeEfeito = DadosMobsCards.Player[PersonagemEscolhido][NomeCarta].Nbuff;
	
	if(tipoDoBuff == 'Defesa'){
		EfeitosTodosEmCampo.Player[posicao][nomeEfeito] = {
    	Turnos: 3,
      Def: 20 / 100
    };
	}
	else if(tipoDoBuff == 'Dano'){
		EfeitosTodosEmCampo.Player[posicao][nomeEfeito] = {
    	Turnos: 3,
      Atk: 20 / 100
    };
	}
	else if(tipoDoBuff == 'Cura'){
		let QCura = DadosMobsCards.Player[PersonagemEscolhido][NomeCarta].cura;
		let HPatual = CartasEmCampoStatus.Player[slot].HP;
		let HpMax= CartasEmCampoStatus.Player[slot].HPMax;
		CartasEmCampoStatus.Player[slot].HP = HPatual + QCura;
		
		if(CartasEmCampoStatus.Player[slot].HP > HpMax){
			CartasEmCampoStatus.Player[slot].HP = HpMax;
		}
		
		AtualizarHPs()
	}
	
	const divaApagar = carta;
	if (divaApagar) {
		divaApagar.remove();
		CartaAserExcluida = '';
	}
	cartaSelecionada = '';
	colocaremCampo = "nao";
}
window.GanhoDeEnergia = function(){
	for(let i = 1; i < 10; i++){
		let EnergiaAtualM = CartasEmCampoStatus.IA[`PosicaoT${i}`].Energia;
		CartasEmCampoStatus.IA[`PosicaoT${i}`].Energia = EnergiaAtualM + 1;

		let EnergiaAtualP = CartasEmCampoStatus.Player[`PosicaoTP${i}`].Energia;
		CartasEmCampoStatus.Player[`PosicaoTP${i}`].Energia = EnergiaAtualP + 1;

		let EMobs = CartasEmCampoStatus.IA[`PosicaoT${i}`].Energia;
		console.log(CartasEmCampoStatus.IA[`PosicaoT${i}`]);
	}
}
/*=========================================
		 FUNÇÕES GERAIS
==========================================*/
let CartasASortear = [];

window.resetarOBaralho = function(){
	CartasASortear = [...CardsPlayer];
	//alert(`reseto o baralho`)
}
window.CicloCartas = function () {
	/* função que cria as cartas da mao do player ao iniciar o combate */
	if(CartasASortear.length < 1){
		resetarOBaralho();
	};
	
	const MaoPlayer = document.getElementById("RowPlayer");
	MaoPlayer.innerHTML = '';
	cartasEMaos.length = 0;

	for (let i = 0; i < 4; i++) {
		const divCard = document.createElement("div");
		divCard.id = `SlotC${i}`;
		divCard.classList.add("CardsSlots", "imagemStyle");

		const indiceSorteado = Math.floor(Math.random() * CartasASortear.length);
		const CardSelecionado = CartasASortear.splice(indiceSorteado, 1)[0];

		if (CardSelecionado) {
			cartasEMaos.push(CardSelecionado)
		}

		divCard.dataset.nome = CardSelecionado;
		let dataCard = divCard.dataset.nome;
		let caminhoIMG = window.CentralImgCardsCF.ImagensComFundo[dataCard];

		if (caminhoIMG) {
			divCard.style.backgroundImage = `url('${caminhoIMG}')`;
		}

		divCard.onclick = function () {
			window.CardSelecionado(this.id);
		};

		MaoPlayer.appendChild(divCard);
	}
};

function montarPainelPlayer(CardPosition, Idslot){
	let slotTabuleiro = CardPosition;
		// PEGAR A CATEGORIA DA CARTA, INVOCAÇÃO, BUFF E DEBUFF
		let NomedaCarta = cartasEMaos[numero];
		let CategoriaDaCarta = DadosMobsCards.Player[PersonagemEscolhido][NomedaCarta].Categoria;
		
		/*passar a posicao da carta para a funcao atacarPlayer*/
		state.CartaEscolhida = Idslot;
	
		let ExisteMsm = Idslot.split("PosicaoTP");
		let NumVer = ExisteMsm[1];
		let Verificar = NumVer - 1;
	
		/* Parte de cima do pop onde fica a infos da carta do player selecionada */
		const DisplayImg = document.getElementById("BoxImg");
		const DisplayNome = document.getElementById("RowNome");
		const DisplayTipo = document.getElementById("RowTipo");
		
		const DisplayHP = document.getElementById("hptext");
		const DisplayHPFill = document.getElementById("hpfill");
		
		const DisplayEnergia = document.getElementById("Energiatext");
		const DisplayEFill = document.getElementById("energiafill");
		
		const DisplayEfeitos = document.getElementById("RowEfeitos");
		DisplayEfeitos.innerHTML = '';
	
		if (!CardPosition) {
			console.error("O slot do tabuleiro não foi passado para a função!");
			return;
		}
		if (numero === undefined || numero === null) {
			console.warn("Nenhuma carta foi selecionada ainda!");
			return;
		}
	
		const CartasEmcampo = tabuleiroP.filter(slot => slot !== '').length;
	
		if (colocaremCampo === "sim" && VezdeQuem != 'IA') {
			if(CategoriaDaCarta == 'Invocacao' && tabuleiroP[Verificar] == ''){
				if (CartasEmcampo < 4) {
					let numeroint = +numero;
					let IdCardMao = cartasEMaos[numeroint];
					let caminhoIMG = CentralImagens.ImagensSemFundo[IdCardMao];
		
					let partes = Idslot.split("PosicaoTP");
					let IdBoxTabuleiro = partes[1];
					let indexPosition = +IdBoxTabuleiro - 1;
					tabuleiroP[indexPosition] = IdCardMao;
		
					let IDslot = Idslot;
					let Identif = IdCardMao;
					let HP = DadosMobsCards.Player[PersonagemEscolhido][Identif].HPMax;
					
					CartasEmCampoStatus.Player[IDslot] = {
						nome: Identif,
						HP: HP,
						HPMax: HP,
						Energia: 1,
						EnergiaMax: 6
					};
		
					AtualizarHPs();
		
					if (caminhoIMG) {
						slotTabuleiro.style.backgroundImage = `url('${caminhoIMG}')`;
					}
		
					slotTabuleiro.dataset.IdUnico = `Mob${indexPosition}`;
		
					const divaApagar = CartaAserExcluida;
		
					if (divaApagar) {
						divaApagar.remove();
						CartaAserExcluida = '';
					}
					cartaSelecionada = '';
					colocaremCampo = "nao";
				} else {
					console.log("Limite atingido");
				}
			} else if(CategoriaDaCarta !== 'Invocacao' && tabuleiroP[Verificar] !== '') 
			{
				let MobP = `Mob${Verificar}`
				window.AplicarEfeito(MobP, NomedaCarta, Idslot, CartaAserExcluida);
			}
		}
		else if (colocaremCampo === "nao" && VezdeQuem != 'IA') {
			let partes = Idslot.split("PosicaoTP");
			let IdBoxTabuleiro = partes[1];
			let indexPosition = +IdBoxTabuleiro - 1;
			let indexCarta = tabuleiroP[indexPosition];
	
			if (tabuleiroP[indexPosition] !== '') {
				let IDslot = Idslot;
				let HPAtual = CartasEmCampoStatus.Player[IDslot].HP;
				let HPmaximo = CartasEmCampoStatus.Player[IDslot].HPMax;
				
				let EnergAtual = CartasEmCampoStatus.Player[IDslot].Energia;
				let Energmaximo = CartasEmCampoStatus.Player[IDslot].EnergiaMax;
				
				const CaminhoImg = CentralImgCardsCF.ImagensComFundo[indexCarta];
	
				if (CaminhoImg) {
					DisplayImg.style.backgroundImage = `url('${CaminhoImg}')`;
				} else {
					DisplayImg.style.backgroundImage = 'none';
				}
	
				DisplayNome.innerText = indexCarta;
				state.cartaAtual = indexCarta;
				DisplayHP.innerText = ` HP: ${HPAtual}/ ${HPmaximo}`;
				DisplayEnergia.innerText = `Energia: ${EnergAtual}/ ${Energmaximo}`;
				
				let HPPorcentagem = (HPAtual / HPmaximo) * 100;
				DisplayHPFill.style.width = `${HPPorcentagem}%`;
				
				let EnerPorcentagem = (EnergAtual / Energmaximo) * 100;
				DisplayEFill.style.width = `${EnerPorcentagem}%`;
				
				DisplayTipo.innerText = "Monstro";
	
				state.IdentificadorUnico = slotTabuleiro.dataset.IdUnico || "vazio";
	
				Object.keys(EfeitosTodosEmCampo.Player[state.IdentificadorUnico] || {}).forEach(objetos => {
					let EfeitoNome = objetos;
					const EfeitoBox = document.createElement("div");
					let ImgEfeito = CentralImagens.iconEfeitos[EfeitoNome];
	
					EfeitoBox.classList.add('BoxsEfeitos', 'imagemStyle');
					EfeitoBox.style.backgroundImage = `url('${ImgEfeito}')`;
					DisplayEfeitos.appendChild(EfeitoBox);
				})
	
				window.AbrirPopPainel('Mostrar');
			} else {
				console.log("Selecionar uma carta");
			}
		}
		perfilEmCampo();
}
function montarPainelBOT(CardPosition, Idslot){
	let partes = Idslot.split("PosicaoT");
	let Numero = partes[1];
	let Index = Numero - 1;
	state.mobPosition = `Mob${Index}`;
	state.Card_IA_Posicao = Idslot;

	let statusMob = CartasEmCampoStatus.IA[Idslot];
	let nomeMOB = document.getElementById('caixa-nome');
	let TipoMOB = document.getElementById('caixa-tipo');
	nomeMOB.innerText = statusMob.nome;
	let CategoriaMob = DadosMobsCards?.IA?.[statusMob.nome]?.tipo ?? 'nao achou';
	TipoMOB.innerText = CategoriaMob;
	
	let PopUp = document.getElementById('PopPainelfundo');
	let HPtext = document.getElementById('HP-Filltext');
	let Etext = document.getElementById('E-Filltext');
	
	let HPFill = document.getElementById('HP-preenchimento-fill');
	let EFill = document.getElementById('E-preenchimento-fill');
	
	let HPPorcentagem = (statusMob.HP / statusMob.HPMax) * 100;
	HPFill.style.width = `${HPPorcentagem}%`;
	
	let EPorcentagem = (statusMob.Energia / 6) * 100;
	EFill.style.width = `${EPorcentagem}%`;
	
	HPtext.innerText = `${statusMob.HP}/ ${statusMob.HPMax}`;
	Etext.innerText = `${statusMob.Energia}/ 6`;
	
	PopUp.classList.remove('oculto');
}
	
window.CardSelecionado = function (idCard) {
	if(VezdeQuem != 'IA'){
		AtualizarHPlayer();
		const AllCards = document.querySelectorAll('#RowPlayer .CardsSlots');
		AllCards.forEach(card => card.classList.remove('CardSelecionado'));
		const CardAtual = document.getElementById(idCard);
		CartaAserExcluida = CardAtual;
		if (cartaSelecionada == '' || cartaSelecionada !== idCard) {
			if (CardAtual) {
				CardAtual.classList.add('CardSelecionado');
				cartaSelecionada = idCard;
				let partes = idCard.split("SlotC");
				numero = partes[1];
				colocaremCampo = "sim";
			}
			else {
				console.error("Carta " + idCard + " não foi encontrada!");
				return;
			}
		}
		else if (cartaSelecionada === idCard) {
			CardAtual.classList.remove('CardSelecionado');
			colocaremCampo = "nao"
			cartaSelecionada = '';
		}
	}
};
window.CardNoTabuleiro = function (CardPosition, Idslot, Quem) {
	let PopPainel = document.getElementById('PopPainel');
	let PainelBOT = document.getElementById('Painel-IA');
	
	if(Quem == 'Player'){
		PainelBOT.classList.add('oculto');
		PopPainel.classList.remove('oculto');
		montarPainelPlayer(CardPosition, Idslot);
	}
	else if(Quem == 'IA'){
		if(CartasEmCampoStatus.IA[Idslot].nome != ''){
			PopPainel.classList.add('oculto');
			PainelBOT.classList.remove('oculto');
			montarPainelBOT(CardPosition, Idslot);
		}
	}
	else{
		alert('ERRO');
	}
};

window.AbrirPopPainel = function (PopCorpotamento) {
	const POP = document.getElementById("PopPainelfundo");
	const BtnAtacar = document.getElementById('BtnAtk');

	if (PopCorpotamento == "Mostrar") {
		POP.classList.remove("oculto");
	}
	else if (PopCorpotamento == "Esconder") {
		POP.classList.add("oculto");
		BtnAtacar.innerText = 'Atacar';
		state.btnAtk = 'Atacar';
		BtnAtacar.classList.remove("btnsAcoesATK");
		BtnAtacar.classList.add("btnsAcoes");
	}
}
window.perfilEmCampo = function (aba) {
	/* Função que cria os perfies dos mobs em campo no pop, criando suas fotos, hp e nomes */
	let num = 1; let PerfilLoop;
	const btnMobs = document.getElementById('trocaInimigo');
	const btnPlayer = document.getElementById('trocaPlayer');
	const DivPerfilPai = document.getElementById("DivPerfies");
	DivPerfilPai.innerHTML = '';

	if (aba === 'doPlayer' || aba === 'doBot') {
		abaAtivaPerfil = aba;
	}

	if (abaAtivaPerfil === "doPlayer") {
		btnMobs.className = "DivsTrocar";
		btnPlayer.className = "DivsTrocar2";
		PerfilLoop = tabuleiroP;
	} else {
		btnMobs.className = "DivsTrocar2";
		btnPlayer.className = "DivsTrocar";
		PerfilLoop = tabuleiroPE.flat();
	}

	PerfilLoop.forEach((Perfil, index) => {
		if (Perfil !== '') {
			const BoxPerfilPai = document.createElement("div");
			BoxPerfilPai.id = `BoxPerfilMob${num}`;
			BoxPerfilPai.className = "boxPerfilMobs";
			BoxPerfilPai.dataset.nome = index;

			if (state.btnAtk == 'Cancelar' || state.skillAtivado == 'sim') {
				if (abaAtivaPerfil === "doBot") {
					BoxPerfilPai.style.border = "1.5px solid #C2C18A";
				}
			}

			DivPerfilPai.appendChild(BoxPerfilPai);

			if (state.skillAtivado == 'sim') {
				BoxPerfilPai.onclick = function (e) {
					PlyerSkills(this);
				}
			}
			else {
				BoxPerfilPai.onclick = function (e) {
					PlyerAtacar(e);
				}
			}

			const imgbox = document.createElement("div");
			imgbox.id = `MobPimg${num}`;
			imgbox.className = "MobsIMG";
			BoxPerfilPai.appendChild(imgbox);

			const Namebox = document.createElement("div");
			Namebox.id = `idbarnome${num}`;
			Namebox.className = "BarsName";
			BoxPerfilPai.appendChild(Namebox);

			const HPbox = document.createElement("div");
			HPbox.id = `idbarHP${num}`;
			HPbox.className = "BarsHP";

			let numeroDaPosicao = index + 1;
			let stringHP = "HP 10/ 10";

			if (abaAtivaPerfil === "doBot") {
				let chavePosicao = `PosicaoT${numeroDaPosicao}`;
				let statusMob = CartasEmCampoStatus.IA[chavePosicao];

				if (statusMob && statusMob.nome !== '') {
					stringHP = `HP ${statusMob.HP}/ ${statusMob.HPMax}`;
				}
			} else {
				let chavePosicao = `PosicaoTP${numeroDaPosicao}`;

				let statusMobP = CartasEmCampoStatus.Player[chavePosicao];

				if (statusMobP && statusMobP.nome !== '') {
					stringHP = `HP ${statusMobP.HP}/ ${statusMobP.HPMax}`;
				}
			}

			HPbox.innerText = stringHP;
			BoxPerfilPai.appendChild(HPbox);

			let caminhoimg = CentralImagens.ImagensSemFundo[Perfil];

			if (Namebox) {
				Namebox.innerText = Perfil.replace(/([A-Z])/g, ' $1').trim();
			}
			if (imgbox) imgbox.style.backgroundImage = `url('${caminhoimg}')`;

			num++;
		}
	});
};
window.AtualizarHPs = function () {
	/* Função para atualizar os Hps de todos em campo */
	/* Parte dos Mobs da Ia*/
	for (let i = 1; i <= 9; i++) {
		const chavePosicao = document.getElementById(`PosicaoT${i}`);
		const indexPosicao = `PosicaoT${i}`;
		if (CartasEmCampoStatus.IA[indexPosicao].nome != '') {
			const dadosP = CartasEmCampoStatus.IA[indexPosicao];
			chavePosicao.innerText = ` HP:\n ${dadosP.HP}/ ${dadosP.HPMax}`;
		} else {
			chavePosicao.innerText = '';
		}
	}

	/*Parte das cartas do Player*/
	tabuleiroP.forEach((hpSlot, index) => {
		if (hpSlot !== '') {
			const numPosicao = index + 1;
			const indexPosicao = `PosicaoTP${numPosicao}`;
			const chavePosicao = document.getElementById(indexPosicao);
			const dadosP = CartasEmCampoStatus.Player[indexPosicao];

			if (chavePosicao && dadosP) {
				chavePosicao.innerText = ` HP:\n ${dadosP.HP}/ ${dadosP.HPMax}`;
			}
		}
	});
}
window.verificarMorte = function (CartaAlvo) {
	let MobDeletar = CartaAlvo;
	const PosicaoNoTabuleiro = document.getElementById(MobDeletar);
	PosicaoNoTabuleiro.style.backgroundImage = '';
	CartasEmCampoStatus.IA[CartaAlvo].nome = '';
	CartasEmCampoStatus.IA[CartaAlvo].HP = 0;
	CartasEmCampoStatus.IA[CartaAlvo].HPMax = 0;
	CartasEmCampoStatus.IA[CartaAlvo].Energia = 0;

	let partes = MobDeletar.split("PosicaoT");
	let Numero = partes[1];
	let Index = Numero - 1;

	let linha = Math.floor(Index / 3);
	let coluna = Index % 3;
	tabuleiroPE[linha][coluna] = '';

	const matrizEstaVazia = tabuleiroPE.every(linha =>
		linha.every(slot => slot === '')
	);

	if (matrizEstaVazia) {
		terminarCombateAtual();
	}
}
window.terminarCombateAtual = function () {
	alert('Cabou o Combate');

	AbrirPopPainel('Esconder');
	tabuleiroP.fill('');
	mudarTela('TelaPrincipal')
}
window.EncerrarTurno = function () {
	if(VezdeQuem == 'Player'){
		AcoesIA();
	}else{
		console.log(`ja em acao`)
	}
}
window.VerificarTurnos = function (Vez) {;
	const DivTurno = document.getElementById('BoxTurno');

	if (Vez == 'IA') {
		VezdeQuem = 'IA';
		Turnos++;
	}
	else {
		VezdeQuem = 'Player';
		controleEnergia('resetar');
		GanhoDeEnergia();
		CicloCartas();
	}
	DivTurno.innerText = `Turno: ${VezdeQuem}`;
}
window.VerificarEfeitos = function(){
	for(let i = 0; i < 9; i++){
		const MobAtual = `mob${i}`
		console.log(EfeitosTodosEmCampo.Player[MobAtual]);
	}
}