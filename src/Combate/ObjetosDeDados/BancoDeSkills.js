/* CENTRAL DE TODAS AS SKILS DO GAME*/
export const CentralSkills = {
	'Bite':	{ dano: 4, tier: 2, custo: 1, descricao: 'Uma mordida que causa dano  baixo' },
	
	'Crunch':	{ dano: 4, tier: 2, custo: 2, descricao: 'Uma mordida que causa dano  medio, podendo critar' },

	'Mordida Sangrenta': { dano: 8, tier: 3, custo: 3, efeito: { Sangramento: { turno: 3, dano: 4 } }, descricao: 'Uma mordida tão forte que faz seu alvo sangrar, causando sangramento no alvo' },
	
	'Mordida venenosa': { dano: 8, tier: 3, custo: 3, efeito: { poison: { turno: 3, dano: 4 } }, descricao: 'Uma mordida que inflige envenenamento no alvo, além de causa dano fisico no alvo' },
	
	'bater de asas':	{ dano: 6, tier: 1, custo: 2, descricao: 'Ao bater as asas gera rajadas de vento que causa dano medio' },

	'Ventania':	{ dano: 8, tier: 2, custo: 2, descricao: 'Um tornado que desvasta tudo pela frentez que causa dano alto' },

	'Lançar teia': { dano: 0, tier: 3, custo: 2, descricao: 'O usuario lança uma teia inimigo impedindo ele de fazer qualquer ação por 2 turnos' },
	
	'Cabeçada':	{ dano: 8, tier: 2, custo: 1, descricao: 'O usuário da uma cabeçada no alvo, causando dano baixo no alvo, podendo cdeixar o alvo atordoado' },
	
	'Lingua Venenosa':	{ dano: 8, tier: 2, custo: 2, efeito: { poison: { turno: 3, dano: 4 } }, descricao: 'O usuário usa sua lingua que contem veneno para acertar o alvo, causando dano baixo e envenenamento no alvo' },

	'Arranhada': { dano: 3, tier: 1, custo: 0, descricao: 'o usuário areanha seu alvo, tendo uma chance de causa sangramento no alvo' },

	'Lança Chamas': { dano: 10, tier: 3, custo: 3, descricao: 'Uma rajada forte de dano que causa burn, além de causar dano massivo no seu alvo' },
	
	'Aumento de veneno': { dano: 0, tier: 3, custo: 1, descricao: 'O usuario se concentra e banha suas maos com seu veneno, todo ataque do usuario causa envenenamento no alvo' },
}