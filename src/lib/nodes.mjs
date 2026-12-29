/**
 * 资料里的分项节点数，和总数、地区清单能不能对上。
 * 分项相加已经等于总数、却还有地区没写数量，说明资料自己有矛盾：页面不显示分项，检查脚本给出提示。
 */
export function nodeCountsFit({ nodeRegions, nodeCounts }) {
  const total = nodeRegions?.match(/(\d+)(\+?) ?个节点/);
  if (!total || !nodeCounts) return false;
  const items = [...nodeCounts.replace(/（.*?）/g, '').matchAll(/(?:^|[、，])([^、，\d]+) (\d+)/g)];
  const sum = items.reduce((n, m) => n + Number(m[2]), 0);
  // 总数写成“50+”，或注明另有地区没标数量时，分项本来就不完整
  if (total[2] || /另有|其余/.test(nodeCounts)) return sum > 0;
  return sum === Number(total[1]) && items.length === nodeRegions.split('，')[0].split('、').length;
}
