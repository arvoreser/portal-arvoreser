// Estado compartilhado do dashboard

let DATA = {records:[], setorRows:[], regRows:[], obsRows:[], bibliotecaRows:[], diarioRows:[], exerciciosAplicadosRows:[], reavaliacao1MesRows:[], reavaliacao2MesRows:[], reavaliacao3MesRows:[], reavaliacao4MesRows:[], reavaliacao5MesRows:[], summary:{total:0, comDor:0, dorMedia:0, prioritarios:0, topSetor:'-', topReg:'-'}};
let selected = null;
let editingExerciseSession = null;
let selectedExerciseNames = new Set();
