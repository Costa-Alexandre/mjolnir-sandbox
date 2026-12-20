const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../branches.html'), 'utf8');
const source = html.slice(html.indexOf('function atlasGraph('), html.indexOf('function buildAtlas('));
const {atlasGraph, realmStyles} = new Function(source + ';return {atlasGraph,realmStyles}')();

function history() {
  const commits = [];
  function commit(...parents) {
    const sha = String(commits.length + 1);
    commits.push({sha, parents});
    return sha;
  }
  function tip(sha, name = 'branch/' + sha) {
    return {sha, name, history: commits};
  }
  return {commit, tip};
}

function verify(items, count) {
  const graph = atlasGraph(items, items[0].history);
  assert.equal(graph.count, count);
  const seen = new Set();
  for (const n of graph.nodes) {
    seen.add(n.sha);
    for (const edge of n.edges) {
      assert.ok(edge.parent.rank > n.rank);
      assert.ok(graph.nodes.indexOf(edge.parent) > graph.nodes.indexOf(n));
      for (const sha of edge.skipped) seen.add(sha);
    }
  }
  assert.equal(seen.size, count);
  assert.equal(graph.nodes.flatMap(n => n.tips).length, items.length);
  return graph;
}

test('linear run, two branches sharing a tip, truncated history', () => {
  const {commit, tip} = history();
  let sha = commit('missing');
  for (let i = 1; i < 100; i++) sha = commit(sha);
  const graph = verify([tip(sha), tip(sha, 'alias')], 100);
  assert.equal(graph.nodes.length, 2);
  assert.ok(graph.nodes[1].truncated);
  assert.equal(graph.nodes[0].edges[0].skipped.length, 98);
});

test('fork, merge and disconnected history', () => {
  const {commit, tip} = history();
  const root = commit(), left = commit(root), right = commit(root);
  const joined = commit(left, right);
  const graph = verify([tip(joined), tip(right), tip(commit())], 5);
  const merge = graph.nodes.find(n => n.sha === joined);
  assert.equal(merge.edges[1].parent.sha, right);
  assert.ok(merge.edges[1].merge);
  assert.equal(graph.nodes.find(n => n.sha === root).children.length, 2);
});

for (const size of [1, 6, 12, 30, 60, 216, 250]) {
  test(size + ' branches, nested forks and repeatable colors', () => {
    const {commit, tip} = history();
    let base = commit(), count = 1;
    const items = [];
    for (let i = 0; i < size; i++) {
      if (i % 3 === 0) { base = commit(base); count++; }
      items.push(tip(commit(base)));
      count++;
    }
    verify(items, count);
    const styles = realmStyles(items);
    assert.deepEqual(styles, realmStyles(items.slice().reverse()));
    const combinations = new Set([...styles.values()].map(s => s.realm + '/' + s.hue));
    assert.equal(combinations.size, Math.min(216, size));
  });
}
