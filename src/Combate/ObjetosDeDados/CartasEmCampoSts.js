/* CENTRAL DAS INFORMAÇÕES TODAS AS CARTAS EM COMBATE*/
const status = (nome = '', hp = 0, hpMax = 0, e = 1, eMax = 6) =>  ({ nome, HP: hp, HPMax: hpMax, Energia: e, EnergiaMax: eMax });

export const CartasEmCampoStatus = {
  IA: {
    PosicaoT1: status(),
    PosicaoT2: status(),
    PosicaoT3: status(),
    PosicaoT4: status(),
    PosicaoT5: status(),
    PosicaoT6: status(),
    PosicaoT7: status(),
    PosicaoT8: status(),
    PosicaoT9: status(),
  },
  Player: {
    PosicaoTP1: status(),
    PosicaoTP2: status(),
    PosicaoTP3: status(),
    PosicaoTP4: status(),
    PosicaoTP5: status(),
    PosicaoTP6: status(),
    PosicaoTP7: status(),
    PosicaoTP8: status(),
    PosicaoTP9: status(),
  }
};

export const EfeitosTodosEmCampo = {
	Player: {
		Mob0: {},
		Mob1: {},
		Mob2: {},
		Mob3: {},
		Mob4: {},
		Mob5: {},
		Mob6: {},
		Mob7: {},
		Mob8: {},
	},
	IA: {
		Mob0: { 'Burn': { turno: 1, dano: 10 }  },
		Mob1: {},
		Mob2: {},
		Mob3: {},
		Mob4: {},
		Mob5: {},
		Mob6: {},
		Mob7: {},
		Mob8: {},
	}
}