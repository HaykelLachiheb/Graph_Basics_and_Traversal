class Graph {
  constructor(isDirected = false) {
    this.adjList = new Map();  // adjacency list
    this.isDirected = isDirected;
  }

  // Add a vertex
  addVertex(vertex) {
    if (!this.adjList.has(vertex)) {
      this.adjList.set(vertex, []);
    }
  }

  // Add an edge
  addEdge(v1, v2) {
    this.addVertex(v1);
    this.addVertex(v2);

    this.adjList.get(v1).push(v2);
    if (!this.isDirected) {
      this.adjList.get(v2).push(v1);
    }
  }

  // Remove an edge
  removeEdge(v1, v2) {
    if (this.adjList.has(v1)) {
      this.adjList.set(
        v1,
        this.adjList.get(v1).filter((v) => v !== v2)
      );
    }

    if (!this.isDirected && this.adjList.has(v2)) {
      this.adjList.set(
        v2,
        this.adjList.get(v2).filter((v) => v !== v1)
      );
    }
  }

  // Check if edge exists
  hasEdge(v1, v2) {
    return this.adjList.has(v1) && this.adjList.get(v1).includes(v2);
  }

  // Print the graph
  printGraph() {
    for (let [vertex, edges] of this.adjList) {
      console.log(`${vertex} -> ${edges.join(", ")}`);
    }
  }

  // Depth-First Search (DFS)
  dfs(start) {
    const visited = new Set();

    const dfsHelper = (vertex) => {
      if (!vertex) return;
      visited.add(vertex);
      console.log(vertex);
      for (let neighbor of this.adjList.get(vertex)) {
        if (!visited.has(neighbor)) {
          dfsHelper(neighbor);
        }
      }
    };

    dfsHelper(start);
  }

  // Breadth-First Search (BFS)
  bfs(start) {
    const visited = new Set();
    const queue = [start];
    visited.add(start);

    while (queue.length > 0) {
      const vertex = queue.shift();
      console.log(vertex);

      for (let neighbor of this.adjList.get(vertex)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
  }
}

// --------------------------
// Testing the Graph
// --------------------------
const graph = new Graph(false); // false -> undirected graph

// Add edges
graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "C");
graph.addEdge("C", "D");

// Print the graph
console.log("Graph:");
graph.printGraph();

// Check edges
console.log("\nCheck edge A -> B:", graph.hasEdge("A", "B")); // true
console.log("Check edge B -> D:", graph.hasEdge("B", "D")); // false

// Remove edge
graph.removeEdge("A", "B");
console.log("\nGraph after removing edge A-B:");
graph.printGraph();

// DFS traversal from A
console.log("\nDFS Traversal starting from A:");
graph.dfs("A");

// BFS traversal from A
console.log("\nBFS Traversal starting from A:");
graph.bfs("A");