
export const IndicadorDanoPx = {
	PxIA: {
		'SLOT1': { left: 25, top: 13 },
		'SLOT2': { left: 57, top: 13 },
		'SLOT3': { left: 89, top: 13 },
		'SLOT4': { left: 25, top: 24 },
		'SLOT5': { left: 57, top: 24 },
		'SLOT6': { left: 89, top: 24 },
		'SLOT7': { left: 25, top: 35 },
		'SLOT8': { left: 57, top: 35 },
		'SLOT9': { left: 89, top: 35 },
	},
	PxPlayer: {
		'SLOT1': { left: 25, top: 45 },
		'SLOT2': { left: 57, top: 45 },
		'SLOT3': { left: 89, top: 45 },
		'SLOT4': { left: 25, top: 55.5 },
		'SLOT5': { left: 57, top: 55.5 },
		'SLOT6': { left: 89, top: 55.5 },
		'SLOT7': { left: 25, top: 66 },
		'SLOT8': { left: 57, top: 66 },
		'SLOT9': { left: 89, top: 66 },
	}
};

window.AnimacaoChacoalhar = function (div) {
	let DivAnimar = document.getElementById(div);
	DivAnimar.style.animation = 'chacoalhar 0.5s linear';

	setTimeout(() => {
		DivAnimar.style.animation = '';
	}, 500);
}
window.AnimacaoAtacar = function (div) {
	let DivAnimar = document.getElementById(div);
	DivAnimar.style.animation = 'IAatacar 0.5s linear';

	setTimeout(() => {
		DivAnimar.style.animation = '';
	}, 500);
}
window.AnimacaoAtacarPlyr = function (div) {
	let DivAnimar = document.getElementById(div);
	DivAnimar.style.animation = 'PlyerAtacar 0.5s linear';

	setTimeout(() => {
		DivAnimar.style.animation = '';
	}, 500);
}

window.IndicadorDeDanoM = function(Quem, Slot, dano) {
	let Pxtop; let Pxleft; let slotPx;
	slotPx = `SLOT${Slot}`;
	Pxleft = IndicadorDanoPx[Quem][slotPx].left;
	Pxtop = IndicadorDanoPx[Quem][slotPx].top;
	
	let boxDano  = document.getElementById('danoFlutuante');
	boxDano.style.left = `${Pxleft}%`;
	boxDano.style.top = `${Pxtop}%`;
	boxDano.classList.remove('oculto');
	boxDano.innerText = dano;
}
window.IndicadorDeDanoE = function() {
	let boxDano  = document.getElementById('danoFlutuante');
	boxDano.classList.add('oculto');
}