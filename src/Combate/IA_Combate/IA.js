import { CentralImagens } from '../ObjetosDeDados/BancoDeimagens.js';
import { DadosMobsCards } from '../ObjetosDeDados/BancoInfosCartas.js';
import { CartasEmCampoStatus, EfeitosTodosEmCampo } from '../ObjetosDeDados/CartasEmCampoSts.js';
import { state } from '../VariaviesList/Variaveis.js';

export function MontarDeckEnimigo () {
	const numeroSorteados = [];
	const categoriaSorteados = [];
	let numeromaxSortear = DecksMobs['Goblins'].length;
	tabuleiroPE = [
		['', '', ''],
		['', '', ''],
		['', '', '']
	];

	while (numeroSorteados.length < 6) {
		const NRandom = Math.floor(Math.random() * numeromaxSortear);
		let ID = DecksMobs['Goblins'][NRandom];
		const ImgCaminho = CentralImagens.ImagensSemFundo[ID];

		const monstroInfo = DadosMobsCards.IA[ID];
		let posicoesPermitidas = monstroInfo.Posicao;

		let linhaEscolhida = posicoesPermitidas[Math.floor(Math.random() * posicoesPermitidas.length)];
		let minSlot = (linhaEscolhida - 1) * 3 + 1;
		let maxSlot = minSlot + 2;

		let PRandom = Math.floor(Math.random() * (maxSlot - minSlot + 1)) + minSlot;

		if (!numeroSorteados.includes(PRandom)) {
			numeroSorteados.push(PRandom);
			let Pindex = PRandom - 1;

			let linha = Math.floor(Pindex / 3);
			let coluna = Pindex % 3;
			tabuleiroPE[linha][coluna] = ID;

			let Max = DadosMobsCards.IA[ID].HPMax;
			let Min = DadosMobsCards.IA[ID].HPminimo;
			let HPsorteado = Math.floor(Math.random() * (Max - Min)) + Min;

			let chavePosicao = `PosicaoT${PRandom}`;
			CartasEmCampoStatus.IA[chavePosicao] = {
				nome: ID,
				HP: HPsorteado,
				HPMax: HPsorteado,
				Energia: 1
			};

			const EnemyPosition = document.getElementById(`PosicaoT${PRandom}`);

			if (EnemyPosition) {
				EnemyPosition.style.backgroundImage = `url('${ImgCaminho}')`;
			} else {
				console.error(`Erro: O elemento HTML com ID 'PosicaoT${PRandom}' não foi encontrado na tela.`);
			}
		}
	}

	AtualizarHPs();
}
window.AcoesIA = async function () {
	let VerifCartaPemCampo = 0;
	let danoAplicar;
	VerificarTurnos('IA');

	tabuleiroP.forEach(nome => {
		if (nome !== '') {
			VerifCartaPemCampo = VerifCartaPemCampo + 1;
		}
	})

	const MobsList = tabuleiroPE.flat();
		let MobAgindo;

		for (let index = 0; index < MobsList.length; index++) {
			let Num = index + 1;
			MobAgindo = `PosicaoT${Num}`;

			if (CartasEmCampoStatus.IA[MobAgindo].nome != '') {

				let cartaAtualMob = CartasEmCampoStatus.IA[MobAgindo].nome;
				let MobInfos = DadosMobsCards.IA[cartaAtualMob].categoria;

				let AlvosValidos = [];

				if (MobInfos === 'ranged') {
					for (let i = 0; i < tabuleiroP.length; i++) {
						if (tabuleiroP[i] != '') {
							AlvosValidos.push(i + 1);
						}
					}
				} else {
					let frontRow = [1, 2, 3].filter(slotNum => tabuleiroP[slotNum - 1] !== '');
					let middleRow = [4, 5, 6].filter(slotNum => tabuleiroP[slotNum - 1] !== '');
					let backRow = [7, 8, 9].filter(slotNum => tabuleiroP[slotNum - 1] !== '');

					if (frontRow.length > 0) {
						AlvosValidos = frontRow;
					} else if (middleRow.length > 0) {
						AlvosValidos = middleRow;
					} else {
						AlvosValidos = backRow;
					}
				}

				if (AlvosValidos.length === 0) {
					danoAplicar = DadosMobsCards.IA[cartaAtualMob].dano;
					DanoNoPlayer(danoAplicar);
				}
				else {
					const numSortear = AlvosValidos.length;
					let NRandom = Math.floor(Math.random() * numSortear);
					let NumVerificado = AlvosValidos[NRandom];
					let PPlayer = `PosicaoTP${NumVerificado}`;

					danoAplicar = DadosMobsCards.IA[cartaAtualMob].dano;
					
					let HPlayer = CartasEmCampoStatus.Player[PPlayer].HP;
					CartasEmCampoStatus.Player[PPlayer].HP = HPlayer - danoAplicar;
					
					await new Promise(resolve => setTimeout(resolve, 300));
					IndicadorDeDanoM('PxPlayer', NumVerificado, danoAplicar);
					AnimacaoChacoalhar(PPlayer);
					
					const DivT = document.getElementById(PPlayer);
					
					/* Codigo para quando o mob morrer */
					if (CartasEmCampoStatus.Player[PPlayer].HP <= 0) {
						CartasEmCampoStatus.Player[PPlayer].HP = 0;
						CartasEmCampoStatus.Player[PPlayer].nome = '';
						CartasEmCampoStatus.Player[PPlayer].HPMax = 0;
						CartasEmCampoStatus.Player[PPlayer].Energia = 1;
	
						let posicao = NumVerificado - 1;
						tabuleiroP[posicao] = '';
	
						AtualizarHPs();
	
						DivT.innerText = '';
						DivT.style.backgroundImage = `url('')`;
					}
					else {
						AtualizarHPs();
					}
				}

				AnimacaoAtacar(MobAgindo);

				await new Promise(resolve => setTimeout(resolve, 400));
				IndicadorDeDanoE();
				await new Promise(resolve => setTimeout(resolve, 600));
			}
		}
	
	/*if (VerifCartaPemCampo > 0) {
		
	} else {
		danoAplicar = DadosMobsCards.IA[cartaAtualMob].dano;
		DanoNoPlayer(danoAplicar);
		console.log('Campo vazio')
	}*/

	VerificarTurnos('Player');
}

window.Montar_Container_Efeitos_Bot = function(){
	const caixaPrincipal = document.getElementById('container-aba-efeitos');
	caixaPrincipal.innerHTML = '';

	Object.keys(EfeitosTodosEmCampo?.IA[state.mobPosition] || {}).forEach(objetos => {
		let nomeEfeito = objetos;
		alert(nomeEfeito)

		//let idImg = CentralImagens?.ImagensSemFundo?.iconEfeitos[nomeEfeito] ?? '';
		console.warn('teste2')
		
		let caixa = document.createElement("div");
		caixa.classList.add('containerEfeitos');
		caixaPrincipal.appendChild(caixa);
		console.warn('teste3')
		
		let BoxIcon = document.createElement("div");
		BoxIcon.classList.add('Box-IMG-Efeitos');
		//BoxIcon.style.backgroundImage = `url('${idImg}')`;
		caixa.appendChild(BoxIcon);

		let BoxInfo = document.createElement("div");
		BoxInfo.classList.add('Box-Detalhes-Efeit');
		caixa.appendChild(BoxInfo);
	});
}