const details = {
  fcfs: {
    title: "First-Come, First-Served (FCFS)",
    desc: `
      <strong>Definition:</strong> In FCFS (First-Come, First-Served) scheduling, the process that arrives first in the ready queue is executed first. It follows the First In, First Out (FIFO) rule. It is a nonpreemptive algorithm. Once a process starts, it runs until completion.<br><br>
      <strong>Advantages:</strong> Very simple and easy to implement. Works well when all processes require similar CPU time.<br><br>
      <strong>Disadvantages:</strong> Causes convoy effect: short processes must wait for a long one to finish. No preemption, so response time for short jobs is poor.<br><br>
      <img src="jpg/fcfs.jpg" alt="FCFS Example" style="max-width:400px; margin-top:24px; display:block; margin-left:auto; margin-right:auto;">
      <button class="test-btn" onclick="window.location.href='fcfs-quiz.html'">Test Your Understanding</button>
    `
  },
  sjf: {
    title: "Shortest Job First (SJF)",
    desc: `
      <strong>Definition:</strong> In SJF (Shortest Job First) scheduling, the process with the shortest burst time is executed next. It can be nonpreemptive or preemptive (Shortest Remaining Time First, SRTF).<br><br>
      <strong>Advantages:</strong> Gives minimum average waiting time among all scheduling algorithms. Maximizes throughput since shorter processes finish quickly.<br><br>
      <strong>Disadvantages:</strong> Requires prior knowledge of process burst times. Longer processes may starve if shorter ones keep arriving.<br><br>
      <img src="jpg/sjf.jpg" alt="SJF Example" style="max-width:400px; margin-top:24px; display:block; margin-left:auto; margin-right:auto;">
      <button class="test-btn" onclick="window.location.href='sjf-quiz.html'">Test Your Understanding</button>
    `
  },
  priority: {
    title: "Priority Scheduling",
    desc: `
      <strong>Definition:</strong> Each process is assigned a priority number, and the CPU is allocated to the highest priority process (smaller number means higher priority). It can be preemptive or nonpreemptive.<br><br>
      <strong>Advantages:</strong> Important (high priority) processes are executed first. Flexible, can be used for both real-time and general-purpose tasks.<br><br>
      <strong>Disadvantages:</strong> Starvation. Low priority processes may never execute. Requires aging to prevent starvation.<br><br>
      <img src="jpg/priority.jpg" alt="Priority Scheduling Example" style="max-width:400px; margin-top:24px; display:block; margin-left:auto; margin-right:auto;">
      <button class="test-btn" onclick="window.location.href='priority-quiz.html'">Test Your Understanding</button>
    `
  },
  rr: {
    title: "Round Robin",
    desc: `
      <strong>Definition:</strong> Each process is given a fixed time slice (time quantum) in a cyclic order. If a process doesn’t finish within its quantum, it moves to the end of the queue. This is preemptive and ideal for time-sharing systems.<br><br>
      <strong>Advantages:</strong> Fair scheduling. Every process gets equal CPU time. Good response time for interactive users.<br><br>
      <strong>Disadvantages:</strong> High context switching if the time quantum is too small. Larger turnaround time than SJF.<br><br>
      <img src="jpg/rr.jpg" alt="Round Robin Example" style="max-width:400px; margin-top:24px; display:block; margin-left:auto; margin-right:auto;">
      <button class="test-btn" onclick="window.location.href='rr-quiz.html'">Test Your Understanding</button>
    `
  },
  mlq: {
    title: "Multilevel Queue Scheduling",
    desc: `
      <strong>Definition:</strong> Processes are divided into multiple queues by type or priority (system, interactive, batch). Each queue has its own scheduling algorithm (RR for interactive, FCFS for batch).<br><br>
      <strong>Advantages:</strong> Different types of processes handled efficiently using separate algorithms. Suitable for distinct process classes.<br><br>
      <strong>Disadvantages:</strong> No movement between queues, so lower priority queues may face starvation. Fixed priority allocation between queues may be unfair.<br><br>
      <img src="jpg/mlq.jpg" alt="Multilevel Queue Example" style="max-width:400px; margin-top:24px; display:block; margin-left:auto; margin-right:auto;">
      <button class="test-btn" onclick="window.location.href='mlq-quiz.html'">Test Your Understanding</button>
    `
  },
  mlfq: {
    title: "Multilevel Feedback Queue Scheduling",
    desc: `
      <strong>Definition:</strong> Improved Multilevel Queue. Processes can move between queues by behavior and CPU usage. New jobs start in the top queue. They move down if more CPU is needed.<br><br>
      <strong>Advantages:</strong> Flexible and adaptive. Adjusts automatically to process needs. Prevents starvation using aging.<br><br>
      <strong>Disadvantages:</strong> Complex to implement and tune parameters (number of queues, time slices, etc.).<br><br>
      <img src="jpg/mlfq.jpg" alt="Multilevel Feedback Queue Example" style="max-width:400px; margin-top:24px; display:block; margin-left:auto; margin-right:auto;">
      <button class="test-btn" onclick="window.location.href='mlfq-quiz.html'">Test Your Understanding</button>
    `
  }
};


function showAlgo(key) {
  document.getElementById("main-menu").style.display = "none";
  document.getElementById("algo-details").style.display = "flex";
  document.getElementById("algo-content").innerHTML = `<h2>${details[key].title}</h2><div>${details[key].desc}</div>`;
}

// For quizzes: All algorithms now go direct to their quiz HTML
function testUnderstanding(topic) {
  window.location.href = topic + '-quiz.html';
}

function backToMenu() {
  document.getElementById("algo-details").style.display = "none";
  document.getElementById("main-menu").style.display = "flex";
}
