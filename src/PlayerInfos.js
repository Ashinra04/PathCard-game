export const PlayerInfos = {
	HP: 100,
	HPMax: 100,
}
window.CardsPlayer = []
window.DanoNoPlayer = function(dano){
	AtualizarHPlayer();
	let HpPlayer = PlayerInfos.HP;
	PlayerInfos.HP = HpPlayer - dano;
}