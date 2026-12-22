function reason(row, days) {
  if (row.block) return row.block
  if (row.age < days) return 'Рано писать'
  return ''
}
function csv(tasks) {
  const cell = value => {
    const s = String(value).replace(/[\r\n\t]/g, ' ')
    return '"' + (/^\s*[=+@-]/.test(s) ? "'" : '') + s.replaceAll('"','""') + '"'
  }
  return '\uFEFF' + [['Смета','Менеджер','Сумма, ₽','Черновик'], ...tasks.map(t=>[t.id,t.owner,t.price,t.text])]
    .map(row=>row.map(cell).join(';')).join('\r\n')
}
if (typeof module !== 'undefined') module.exports = {reason,csv}
