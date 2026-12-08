const a=[],s="Bowserinator",n="2023-12-30",o=!1,e=`<div class="callout callout--note" role="note">
<div class="callout__title">
Note
</div>
<div class="callout__body">
<p>So uhhh I think Google killed foobar anyways (this statement was not fact checked). Also after you finish foobar if you go back you get an extra super-secret problem that’s number theory (I suck at math)</p>
</div>
</div>
<div class="callout callout--warn" role="note">
<div class="callout__title">
Warn
</div>
<div class="callout__body">
<p>The solutions work but they suck I was speedrunning and did not clean up the code so there is a lot of logic that can be simplified</p>
</div>
</div>
<h2 id="level-1">Level 1</h2>
<h3 id="problem-statement">Problem Statement</h3>
<h4 id="minion-work-assignments">Minion Work Assignments</h4>
<p>Commander Lambda’s minions are upset! They’re given the worst jobs on the whole space station, and some of them are starting to complain that even those worst jobs are being allocated unfairly. If you can fix this problem, it’ll prove your chops to Commander Lambda so you can get promoted!</p>
<p>Minions’ tasks are assigned by putting their ID numbers into a list, one time for each day they’ll work that task. As shifts are planned well in advance, the lists for each task will contain up to 99 integers. When a minion is scheduled for the same task too many times, they’ll complain about it until they’re taken off the task completely. Some tasks are worse than others, so the number of scheduled assignments before a minion will refuse to do a task varies depending on the task. You figure you can speed things up by automating the removal of the minions who have been assigned a task too many times before they even get a chance to start complaining.</p>
<p>Write a function called solution(data, n) that takes in a list of less than 100 integers and a number n, and returns that same list but with all of the numbers that occur more than n times removed entirely. The returned list should retain the same ordering as the original list - you don’t want to mix up those carefully-planned shift rotations! For instance, if data was <code>[5, 10, 15, 10, 7]</code> and n was 1, <code>solution(data, n)</code> would return the list <code>[5, 15, 7]</code> because 10 occurs twice, and thus was removed from the list entirely.</p>
<h4 id="languages">Languages</h4>
<p>To provide a Python solution, edit <code>solution.py</code></p>
<p>To provide a Java solution, edit <code>Solution.java</code></p>
<h4 id="test-cases">Test cases</h4>
<p>Your code should pass the following test cases. Note that it may also be run against hidden test cases not shown here.</p>
<pre><code>-- Python cases --  
Input: solution.solution([1, 2, 3], 0)
Output:    

Input: solution.solution([1, 2, 2, 3, 3, 3, 4, 5, 5], 1)
Output: 1,4  

-- Java cases --  
Input: Solution.solution({1, 2, 2, 3, 3, 3, 4, 5, 5}, 1)
Output: 1,4

Input: Solution.solution({1, 2, 3}, 0)
Output: </code></pre>
<h3 id="my-solution">My Solution:</h3>
<div class="sourceCode" id="cb2"><pre class="sourceCode py"><code class="sourceCode python"><span id="cb2-1"><a aria-hidden="true" href="#cb2-1" tabindex="-1"></a><span class="im">from</span> collections <span class="im">import</span> Counter</span>
<span id="cb2-2"><a aria-hidden="true" href="#cb2-2" tabindex="-1"></a></span>
<span id="cb2-3"><a aria-hidden="true" href="#cb2-3" tabindex="-1"></a><span class="kw">def</span> solution(data, n):  </span>
<span id="cb2-4"><a aria-hidden="true" href="#cb2-4" tabindex="-1"></a>    counts <span class="op">=</span> Counter(data)  </span>
<span id="cb2-5"><a aria-hidden="true" href="#cb2-5" tabindex="-1"></a>    <span class="cf">return</span> [x <span class="cf">for</span> x <span class="kw">in</span> data <span class="cf">if</span> counts[x] <span class="op">&lt;=</span> n]</span></code></pre></div>
<h2 id="level-2a">Level 2a</h2>
<h4 id="bunny-worker-locations">Bunny Worker Locations</h4>
<p>Keeping track of Commander Lambda’s many bunny workers is starting to get tricky. You’ve been tasked with writing a program to match bunny worker IDs to cell locations.The LAMBCHOP doomsday device takes up much of the interior of Commander Lambda’s space station, and as a result the work areas have an unusual layout. They are stacked in a triangular shape, and the bunny workers are given numerical IDs starting from the corner, as follows:</p>
<pre><code>| 7
| 4 8
| 2 5 9
| 1 3 6 10</code></pre>
<p>Each cell can be represented as points (x, y), with x being the distance from the vertical wall, and y being the height from the ground. For example, the bunny worker at (1, 1) has ID 1, the bunny worker at (3, 2) has ID 9, and the bunny worker at (2,3) has ID 8. This pattern of numbering continues indefinitely (Commander Lambda has been adding a LOT of workers).</p>
<p>Write a function solution(x, y) which returns the worker ID of the bunny at location (x, y). Each value of x and y will be at least 1 and no greater than 100,000. Since the worker ID can be very large, return your solution as a string representation of the number.</p>
<pre><code>-- Java cases --  
Input:Solution.solution(3, 2)
Output: 9

Input:Solution.solution(5, 10)
Output: 96  

-- Python cases --  
Input:solution.solution(5, 10)
Output: 96

Input:solution.solution(3, 2)
Output:</code></pre>
<h3 id="my-solution-1">My Solution:</h3>
<p>The idea is the difference between consecutive numbers going up increases by 1 each time (<code>1 (+1) 2 (+2) 4 (+3) 7 (+4) 11</code>). The same goes for the difference between consecutive elements of each row (but the difference is constant for a given row).</p>
<p><small>Yes the <code>ninc</code> function below is just multiplication, I wasn’t thinking very hard</small></p>
<div class="sourceCode" id="cb5"><pre class="sourceCode py"><code class="sourceCode python"><span id="cb5-1"><a aria-hidden="true" href="#cb5-1" tabindex="-1"></a><span class="kw">def</span> ninc(start, n, inc <span class="op">=</span> <span class="dv">1</span>):  </span>
<span id="cb5-2"><a aria-hidden="true" href="#cb5-2" tabindex="-1"></a>    <span class="cf">for</span> _ <span class="kw">in</span> <span class="bu">range</span>(n <span class="op">-</span> <span class="dv">1</span>):  </span>
<span id="cb5-3"><a aria-hidden="true" href="#cb5-3" tabindex="-1"></a>        start <span class="op">+=</span> inc  </span>
<span id="cb5-4"><a aria-hidden="true" href="#cb5-4" tabindex="-1"></a>        inc <span class="op">+=</span> <span class="dv">1</span>  </span>
<span id="cb5-5"><a aria-hidden="true" href="#cb5-5" tabindex="-1"></a>    <span class="cf">return</span> start</span>
<span id="cb5-6"><a aria-hidden="true" href="#cb5-6" tabindex="-1"></a></span>
<span id="cb5-7"><a aria-hidden="true" href="#cb5-7" tabindex="-1"></a><span class="kw">def</span> solution(x, y):  </span>
<span id="cb5-8"><a aria-hidden="true" href="#cb5-8" tabindex="-1"></a>    rowstart <span class="op">=</span> ninc(<span class="dv">1</span>, y)  </span>
<span id="cb5-9"><a aria-hidden="true" href="#cb5-9" tabindex="-1"></a>    <span class="cf">return</span> ninc(rowstart, x, y <span class="op">+</span> <span class="dv">1</span>)</span></code></pre></div>
<h2 id="level-2b">Level 2b</h2>
<h4 id="hey-i-already-did-that">Hey, I Already Did That!</h4>
<p>Commander Lambda uses an automated algorithm to assign minions randomly to tasks, in order to keep minions on their toes. But you’ve noticed a flaw in the algorithm – it eventually loops back on itself, so that instead of assigning new minions as it iterates, it gets stuck in a cycle of values so that the same minions end up doing the same tasks over and over again. You think proving this to Commander Lambda will help you make a case for your next promotion. You have worked out that the algorithm has the following process:</p>
<ol type="1">
<li>Start with a random minion ID n, which is a nonnegative integer of length k in base b</li>
<li>Define x and y as integers of length k. x has the digits of n in descending order, and y has the digits of n in ascending order</li>
<li>Define z = x - y. Add leading zeros to z to maintain length k if necessary</li>
<li>Assign n = z to get the next minion ID, and go back to step 2</li>
</ol>
<p>For example, given minion ID n = 1211, k = 4, b = 10, then x = 2111, y = 1112 and z = 2111 - 1112 = 0999. Then the next minion ID will be n = 0999 and the algorithm iterates again: x = 9990, y = 0999 and z = 9990 - 0999 = 8991, and so on.</p>
<p>Depending on the values of n, k (derived from n), and b, at some point the algorithm reaches a cycle, such as by reaching a constant value. For example, starting with n = 210022, k = 6, b = 3, the algorithm will reach the cycle of values [210111, 122221, 102212] and it will stay in this cycle no matter how many times it continues iterating. Starting with n = 1211, the routine will reach the integer 6174, and since 7641 - 1467 is 6174, it will stay as that value no matter how many times it iterates.</p>
<p>Given a minion ID as a string n representing a nonnegative integer of length k in base b, where 2 &lt;= k &lt;= 9 and 2 &lt;= b &lt;= 10, write a function solution(n, b) which returns the length of the ending cycle of the algorithm above starting with n. For instance, in the example above, solution(210022, 3) would return 3, since iterating on 102212 would return to 210111 when done in base 3. If the algorithm reaches a constant, such as 0, then the length is 1.</p>
<pre><code>-- Java cases --  
Input:Solution.solution('1211', 10)
Output: 1

Input:Solution.solution('210022', 3)
Output: 3  

-- Python cases --  
Input:solution.solution('1211', 10)
Output: 1

Input:solution.solution('210022', 3)
Output: 3</code></pre>
<h3 id="my-solution-2">My Solution:</h3>
<p>“Hardest” part is base conversion. Use a hashmap to track each numbers’ position in the cycle.</p>
<div class="sourceCode" id="cb7"><pre class="sourceCode py"><code class="sourceCode python"><span id="cb7-1"><a aria-hidden="true" href="#cb7-1" tabindex="-1"></a><span class="kw">def</span> to_base(n, b):  </span>
<span id="cb7-2"><a aria-hidden="true" href="#cb7-2" tabindex="-1"></a>    <span class="cf">if</span> n <span class="op">==</span> <span class="dv">0</span>:  </span>
<span id="cb7-3"><a aria-hidden="true" href="#cb7-3" tabindex="-1"></a>        <span class="cf">return</span> [<span class="dv">0</span>]  </span>
<span id="cb7-4"><a aria-hidden="true" href="#cb7-4" tabindex="-1"></a>    digits <span class="op">=</span> []  </span>
<span id="cb7-5"><a aria-hidden="true" href="#cb7-5" tabindex="-1"></a>    <span class="cf">while</span> n:  </span>
<span id="cb7-6"><a aria-hidden="true" href="#cb7-6" tabindex="-1"></a>        digits.append(<span class="bu">int</span>(n <span class="op">%</span> b))  </span>
<span id="cb7-7"><a aria-hidden="true" href="#cb7-7" tabindex="-1"></a>        n <span class="op">//=</span> b  </span>
<span id="cb7-8"><a aria-hidden="true" href="#cb7-8" tabindex="-1"></a>    <span class="cf">return</span> digits  </span>
<span id="cb7-9"><a aria-hidden="true" href="#cb7-9" tabindex="-1"></a>      </span>
<span id="cb7-10"><a aria-hidden="true" href="#cb7-10" tabindex="-1"></a><span class="kw">def</span> from_base(n, b):  </span>
<span id="cb7-11"><a aria-hidden="true" href="#cb7-11" tabindex="-1"></a>    <span class="cf">if</span> <span class="bu">len</span>(n) <span class="op">==</span> <span class="dv">0</span> <span class="kw">and</span> n[<span class="dv">0</span>] <span class="op">==</span> <span class="dv">0</span>:  </span>
<span id="cb7-12"><a aria-hidden="true" href="#cb7-12" tabindex="-1"></a>        <span class="cf">return</span> <span class="dv">0</span>  </span>
<span id="cb7-13"><a aria-hidden="true" href="#cb7-13" tabindex="-1"></a>    s <span class="op">=</span> <span class="dv">0</span>  </span>
<span id="cb7-14"><a aria-hidden="true" href="#cb7-14" tabindex="-1"></a>    <span class="cf">for</span> i, digit <span class="kw">in</span> <span class="bu">enumerate</span>(n):  </span>
<span id="cb7-15"><a aria-hidden="true" href="#cb7-15" tabindex="-1"></a>        s <span class="op">+=</span> digit <span class="op">*</span> b <span class="op">**</span> i  </span>
<span id="cb7-16"><a aria-hidden="true" href="#cb7-16" tabindex="-1"></a>    <span class="cf">return</span> s  </span>
<span id="cb7-17"><a aria-hidden="true" href="#cb7-17" tabindex="-1"></a>      </span>
<span id="cb7-18"><a aria-hidden="true" href="#cb7-18" tabindex="-1"></a><span class="kw">def</span> solution(n, b):  </span>
<span id="cb7-19"><a aria-hidden="true" href="#cb7-19" tabindex="-1"></a>    cycle <span class="op">=</span> <span class="dv">0</span>  </span>
<span id="cb7-20"><a aria-hidden="true" href="#cb7-20" tabindex="-1"></a>    n <span class="op">=</span> <span class="bu">int</span>(n, b)  </span>
<span id="cb7-21"><a aria-hidden="true" href="#cb7-21" tabindex="-1"></a>    cycle_start <span class="op">=</span> { n : <span class="dv">0</span> } <span class="co"># Index -&gt; cycle start  </span></span>
<span id="cb7-22"><a aria-hidden="true" href="#cb7-22" tabindex="-1"></a>      </span>
<span id="cb7-23"><a aria-hidden="true" href="#cb7-23" tabindex="-1"></a>    <span class="cf">while</span> <span class="va">True</span>:  </span>
<span id="cb7-24"><a aria-hidden="true" href="#cb7-24" tabindex="-1"></a>        cycle <span class="op">+=</span> <span class="dv">1</span>  </span>
<span id="cb7-25"><a aria-hidden="true" href="#cb7-25" tabindex="-1"></a>        n <span class="op">=</span> to_base(n, b)  </span>
<span id="cb7-26"><a aria-hidden="true" href="#cb7-26" tabindex="-1"></a>        x <span class="op">=</span> <span class="bu">sorted</span>(n)  </span>
<span id="cb7-27"><a aria-hidden="true" href="#cb7-27" tabindex="-1"></a>        y <span class="op">=</span> <span class="bu">sorted</span>(n, reverse<span class="op">=</span><span class="va">True</span>)  </span>
<span id="cb7-28"><a aria-hidden="true" href="#cb7-28" tabindex="-1"></a>        n <span class="op">=</span> from_base(x, b) <span class="op">-</span> from_base(y, b)  </span>
<span id="cb7-29"><a aria-hidden="true" href="#cb7-29" tabindex="-1"></a>        <span class="cf">if</span> n <span class="kw">in</span> cycle_start:  </span>
<span id="cb7-30"><a aria-hidden="true" href="#cb7-30" tabindex="-1"></a>            <span class="cf">return</span> cycle <span class="op">-</span> cycle_start[n]  </span>
<span id="cb7-31"><a aria-hidden="true" href="#cb7-31" tabindex="-1"></a>        cycle_start[n] <span class="op">=</span> cycle</span></code></pre></div>
<h2 id="level-3a">Level 3a</h2>
<p>Commander Lambda has asked for your help to refine the automatic quantum antimatter fuel injection system for the LAMBCHOP doomsday device. It’s a great chance for you to get a closer look at the LAMBCHOP – and maybe sneak in a bit of sabotage while you’re at it – so you took the job gladly. Quantum antimatter fuel comes in small pellets, which is convenient since the many moving parts of the LAMBCHOP each need to be fed fuel one pellet at a time.</p>
<p>However, minions dump pellets in bulk into the fuel intake. You need to figure out the most efficient way to sort and shift the pellets down to a single pellet at a time. The fuel control mechanisms have three operations:</p>
<ol type="1">
<li>Add one fuel pellet</li>
<li>Remove one fuel pellet</li>
<li>Divide the entire group of fuel pellets by 2 (due to the destructive energy released when a quantum antimatter pellet is cut in half, the safety controls will only allow this to happen if there is an even number of pellets)</li>
</ol>
<p>Write a function called solution(n) which takes a positive integer as a string and returns the minimum number of operations needed to transform the number of pellets to 1. The fuel intake control panel can only display a number up to 309 digits long, so there won’t ever be more pellets than you can express in that many digits.</p>
<p>For example: <code>solution(4)</code> returns 2: <code>4 -&gt; 2 -&gt; 1</code>. <code>solution(15)</code> returns 5: <code>15 -&gt; 16 -&gt; 8 -&gt; 4 -&gt; 2 -&gt; 1</code></p>
<pre><code>-- Python cases --  
Input:solution.solution('15')
Output: 5

Input:solution.solution('4')
Output: 2  

-- Java cases --  
Input:Solution.solution('15')
Output: 5

Input:Solution.solution('4')
Output: 2</code></pre>
<h3 id="my-solution-3">My Solution:</h3>
<p>Idea: think of the number as binary string.</p>
<ol type="1">
<li><code>n/2</code> is right shift, only works if last digit is 0 (divisible by 2)</li>
<li>Subtracting 1 removes trailing 1.</li>
<li>Adding 1 eliminates runs of trailing 1s but adds one 1.</li>
</ol>
<p>Try the following:</p>
<ul>
<li>If divisible by 2: divide by 2</li>
<li>If only 1 trailing 1: subtract 1</li>
<li>If many trailing 1s: add 1</li>
</ul>
<div class="sourceCode" id="cb9"><pre class="sourceCode py"><code class="sourceCode python"><span id="cb9-1"><a aria-hidden="true" href="#cb9-1" tabindex="-1"></a><span class="kw">def</span> solution(n):  </span>
<span id="cb9-2"><a aria-hidden="true" href="#cb9-2" tabindex="-1"></a>    n <span class="op">=</span> <span class="bu">int</span>(n)  </span>
<span id="cb9-3"><a aria-hidden="true" href="#cb9-3" tabindex="-1"></a>    <span class="cf">if</span> n <span class="op">==</span> <span class="dv">2</span>:  </span>
<span id="cb9-4"><a aria-hidden="true" href="#cb9-4" tabindex="-1"></a>        <span class="cf">return</span> <span class="dv">1</span>  </span>
<span id="cb9-5"><a aria-hidden="true" href="#cb9-5" tabindex="-1"></a>    <span class="cf">if</span> n <span class="op">==</span> <span class="dv">3</span>:  </span>
<span id="cb9-6"><a aria-hidden="true" href="#cb9-6" tabindex="-1"></a>        <span class="cf">return</span> <span class="dv">2</span>  </span>
<span id="cb9-7"><a aria-hidden="true" href="#cb9-7" tabindex="-1"></a>    c <span class="op">=</span> <span class="dv">0</span>  </span>
<span id="cb9-8"><a aria-hidden="true" href="#cb9-8" tabindex="-1"></a>    <span class="cf">while</span> n <span class="op">&gt;</span> <span class="dv">1</span>:  </span>
<span id="cb9-9"><a aria-hidden="true" href="#cb9-9" tabindex="-1"></a>        <span class="cf">if</span> n <span class="op">==</span> <span class="dv">3</span>:  </span>
<span id="cb9-10"><a aria-hidden="true" href="#cb9-10" tabindex="-1"></a>            c <span class="op">+=</span> <span class="dv">2</span>  </span>
<span id="cb9-11"><a aria-hidden="true" href="#cb9-11" tabindex="-1"></a>            n <span class="op">-=</span> <span class="dv">2</span>  </span>
<span id="cb9-12"><a aria-hidden="true" href="#cb9-12" tabindex="-1"></a>            <span class="cf">continue</span></span>
<span id="cb9-13"><a aria-hidden="true" href="#cb9-13" tabindex="-1"></a></span>
<span id="cb9-14"><a aria-hidden="true" href="#cb9-14" tabindex="-1"></a>        c <span class="op">+=</span> <span class="dv">1</span>  </span>
<span id="cb9-15"><a aria-hidden="true" href="#cb9-15" tabindex="-1"></a>        <span class="cf">if</span> n <span class="op">%</span> <span class="dv">2</span> <span class="op">==</span> <span class="dv">0</span>:  </span>
<span id="cb9-16"><a aria-hidden="true" href="#cb9-16" tabindex="-1"></a>            n <span class="op">//=</span> <span class="dv">2</span>  </span>
<span id="cb9-17"><a aria-hidden="true" href="#cb9-17" tabindex="-1"></a>        <span class="cf">else</span>:  </span>
<span id="cb9-18"><a aria-hidden="true" href="#cb9-18" tabindex="-1"></a>            <span class="cf">if</span> (n <span class="op">&amp;</span> <span class="bn">0b10</span>) <span class="op">==</span> <span class="dv">0</span>: <span class="co"># ends in 1, -1  </span></span>
<span id="cb9-19"><a aria-hidden="true" href="#cb9-19" tabindex="-1"></a>                n <span class="op">-=</span> <span class="dv">1</span>  </span>
<span id="cb9-20"><a aria-hidden="true" href="#cb9-20" tabindex="-1"></a>            <span class="cf">else</span>:  </span>
<span id="cb9-21"><a aria-hidden="true" href="#cb9-21" tabindex="-1"></a>                n <span class="op">+=</span> <span class="dv">1</span></span>
<span id="cb9-22"><a aria-hidden="true" href="#cb9-22" tabindex="-1"></a>    <span class="cf">return</span> c</span></code></pre></div>
<h2 id="level-3b">Level 3b</h2>
<h4 id="prepare-the-bunnies-escape">Prepare the Bunnies’ Escape</h4>
<p>You’re awfully close to destroying the LAMBCHOP doomsday device and freeing Commander Lambda’s bunny workers, but once they’re free of the work duties the bunnies are going to need to escape Lambda’s space station via the escape pods as quickly as possible. Unfortunately, the halls of the space station are a maze of corridors and dead ends that will be a deathtrap for the escaping bunnies. Fortunately, Commander Lambda has put you in charge of a remodeling project that will give you the opportunity to make things a little easier for the bunnies. Unfortunately (again), you can’t just remove all obstacles between the bunnies and the escape pods - at most you can remove one wall per escape pod path, both to maintain structural integrity of the station and to avoid arousing Commander Lambda’s suspicions.</p>
<p>You have maps of parts of the space station, each starting at a work area exit and ending at the door to an escape pod. The map is represented as a matrix of 0s and 1s, where 0s are passable space and 1s are impassable walls. The door out of the station is at the top left (0,0) and the door into an escape pod is at the bottom right (w-1,h-1). Write a function solution(map) that generates the length of the shortest path from the station door to the escape pod, where you are allowed to remove one wall as part of your remodeling plans. The path length is the total number of nodes you pass through, counting both the entrance and exit nodes. The starting and ending positions are always passable (0). The map will always be solvable, though you may or may not need to remove a wall. The height and width of the map can be from 2 to 20. Moves can only be made in cardinal directions; no diagonal moves are allowed.</p>
<pre><code>-- Python cases --  
Input: solution.solution([[0, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 0], [0, 0, 0, 0, 0, 0], [0, 1, 1, 1, 1, 1], [0, 1, 1, 1, 1, 1], [0, 0, 0, 0, 0, 0]])
Output: 11

Input: solution.solution([[0, 1, 1, 0], [0, 0, 0, 1], [1, 1, 0, 0], [1, 1, 1, 0]])
Output: 7  

-- Java cases --  
Input: Solution.solution({{0, 1, 1, 0}, {0, 0, 0, 1}, {1, 1, 0, 0}, {1, 1, 1, 0}})
Output: 7

Input: Solution.solution({{0, 0, 0, 0, 0, 0}, {1, 1, 1, 1, 1, 0}, {0, 0, 0, 0, 0, 0}, {0, 1, 1, 1, 1, 1}, {0, 1, 1, 1, 1, 1}, {0, 0, 0, 0, 0, 0}})
Output: 11</code></pre>
<h3 id="my-solution-4">My Solution:</h3>
<p>Do 3D BFS where the z coordinate is whether you removed a wall yet or not (you can only move in 1 direction on z axis).</p>
<div class="sourceCode" id="cb11"><pre class="sourceCode py"><code class="sourceCode python"><span id="cb11-1"><a aria-hidden="true" href="#cb11-1" tabindex="-1"></a><span class="kw">def</span> solution(<span class="bu">map</span>):  </span>
<span id="cb11-2"><a aria-hidden="true" href="#cb11-2" tabindex="-1"></a>    to_visit <span class="op">=</span> [[<span class="dv">0</span>, <span class="dv">0</span>, <span class="dv">0</span>, <span class="dv">1</span>]] <span class="co"># x, y, dis, walls can remove  </span></span>
<span id="cb11-3"><a aria-hidden="true" href="#cb11-3" tabindex="-1"></a>    visited <span class="op">=</span> <span class="bu">set</span>()  </span>
<span id="cb11-4"><a aria-hidden="true" href="#cb11-4" tabindex="-1"></a>      </span>
<span id="cb11-5"><a aria-hidden="true" href="#cb11-5" tabindex="-1"></a>    <span class="kw">def</span> ok(x, y):  </span>
<span id="cb11-6"><a aria-hidden="true" href="#cb11-6" tabindex="-1"></a>        <span class="cf">return</span> x <span class="op">&gt;=</span> <span class="dv">0</span> <span class="kw">and</span> y <span class="op">&gt;=</span> <span class="dv">0</span> <span class="kw">and</span> y <span class="op">&lt;</span> <span class="bu">len</span>(<span class="bu">map</span>) <span class="kw">and</span> x <span class="op">&lt;</span> <span class="bu">len</span>(<span class="bu">map</span>[<span class="dv">0</span>])  </span>
<span id="cb11-7"><a aria-hidden="true" href="#cb11-7" tabindex="-1"></a>      </span>
<span id="cb11-8"><a aria-hidden="true" href="#cb11-8" tabindex="-1"></a>    <span class="cf">while</span> <span class="bu">len</span>(to_visit):  </span>
<span id="cb11-9"><a aria-hidden="true" href="#cb11-9" tabindex="-1"></a>        x, y, dis, walls <span class="op">=</span> to_visit[<span class="dv">0</span>]  </span>
<span id="cb11-10"><a aria-hidden="true" href="#cb11-10" tabindex="-1"></a>        to_visit <span class="op">=</span> to_visit[<span class="dv">1</span>:]  </span>
<span id="cb11-11"><a aria-hidden="true" href="#cb11-11" tabindex="-1"></a>        <span class="cf">if</span> walls <span class="op">&lt;</span> <span class="dv">0</span>:  </span>
<span id="cb11-12"><a aria-hidden="true" href="#cb11-12" tabindex="-1"></a>            <span class="cf">continue</span>  </span>
<span id="cb11-13"><a aria-hidden="true" href="#cb11-13" tabindex="-1"></a>        <span class="cf">if</span> x <span class="op">==</span> <span class="bu">len</span>(<span class="bu">map</span>[<span class="dv">0</span>]) <span class="op">-</span> <span class="dv">1</span> <span class="kw">and</span> y <span class="op">==</span> <span class="bu">len</span>(<span class="bu">map</span>) <span class="op">-</span> <span class="dv">1</span>:  </span>
<span id="cb11-14"><a aria-hidden="true" href="#cb11-14" tabindex="-1"></a>            <span class="cf">return</span> dis <span class="op">+</span> <span class="dv">1</span>  </span>
<span id="cb11-15"><a aria-hidden="true" href="#cb11-15" tabindex="-1"></a>       </span>
<span id="cb11-16"><a aria-hidden="true" href="#cb11-16" tabindex="-1"></a>        h <span class="op">=</span> <span class="bu">str</span>(x) <span class="op">+</span> <span class="st">","</span> <span class="op">+</span> <span class="bu">str</span>(y) <span class="op">+</span> <span class="st">","</span> <span class="op">+</span> <span class="bu">str</span>(walls)  </span>
<span id="cb11-17"><a aria-hidden="true" href="#cb11-17" tabindex="-1"></a>        <span class="cf">if</span> h <span class="kw">in</span> visited:  </span>
<span id="cb11-18"><a aria-hidden="true" href="#cb11-18" tabindex="-1"></a>            <span class="cf">continue</span>  </span>
<span id="cb11-19"><a aria-hidden="true" href="#cb11-19" tabindex="-1"></a>        visited.add(h)  </span>
<span id="cb11-20"><a aria-hidden="true" href="#cb11-20" tabindex="-1"></a>       </span>
<span id="cb11-21"><a aria-hidden="true" href="#cb11-21" tabindex="-1"></a>        <span class="cf">if</span> ok(x, y <span class="op">+</span> <span class="dv">1</span>):  </span>
<span id="cb11-22"><a aria-hidden="true" href="#cb11-22" tabindex="-1"></a>            to_visit.append([x, y <span class="op">+</span> <span class="dv">1</span>, dis <span class="op">+</span> <span class="dv">1</span>, walls <span class="op">-</span> (<span class="bu">map</span>[y <span class="op">+</span> <span class="dv">1</span>][x] <span class="op">==</span> <span class="dv">1</span>)])  </span>
<span id="cb11-23"><a aria-hidden="true" href="#cb11-23" tabindex="-1"></a>        <span class="cf">if</span> ok(x, y <span class="op">-</span> <span class="dv">1</span>):  </span>
<span id="cb11-24"><a aria-hidden="true" href="#cb11-24" tabindex="-1"></a>            to_visit.append([x, y <span class="op">-</span> <span class="dv">1</span>, dis <span class="op">+</span> <span class="dv">1</span>, walls <span class="op">-</span> (<span class="bu">map</span>[y <span class="op">-</span> <span class="dv">1</span>][x] <span class="op">==</span> <span class="dv">1</span>)])  </span>
<span id="cb11-25"><a aria-hidden="true" href="#cb11-25" tabindex="-1"></a>        <span class="cf">if</span> ok(x <span class="op">-</span> <span class="dv">1</span>, y):  </span>
<span id="cb11-26"><a aria-hidden="true" href="#cb11-26" tabindex="-1"></a>            to_visit.append([x <span class="op">-</span> <span class="dv">1</span>, y, dis <span class="op">+</span> <span class="dv">1</span>, walls <span class="op">-</span> (<span class="bu">map</span>[y][x <span class="op">-</span> <span class="dv">1</span>] <span class="op">==</span> <span class="dv">1</span>)])  </span>
<span id="cb11-27"><a aria-hidden="true" href="#cb11-27" tabindex="-1"></a>        <span class="cf">if</span> ok(x <span class="op">+</span> <span class="dv">1</span>, y):  </span>
<span id="cb11-28"><a aria-hidden="true" href="#cb11-28" tabindex="-1"></a>            to_visit.append([x <span class="op">+</span> <span class="dv">1</span>, y, dis <span class="op">+</span> <span class="dv">1</span>, walls <span class="op">-</span> (<span class="bu">map</span>[y][x <span class="op">+</span> <span class="dv">1</span>] <span class="op">==</span> <span class="dv">1</span>)])</span></code></pre></div>
<h2 id="level-3c">Level 3c</h2>
<h4 id="bomb-baby">Bomb, Baby!</h4>
<p>You’re so close to destroying the LAMBCHOP doomsday device you can taste it! But in order to do so, you need to deploy special self-replicating bombs designed for you by the brightest scientists on Bunny Planet. There are two types: Mach bombs (M) and Facula bombs (F). The bombs, once released into the LAMBCHOP’s inner workings, will automatically deploy to all the strategic points you’ve identified and destroy them at the same time. But there’s a few catches. First, the bombs self-replicate via one of two distinct processes: Every Mach bomb retrieves a sync unit from a Facula bomb; for every Mach bomb, a Facula bomb is created;Every Facula bomb spontaneously creates a Mach bomb.</p>
<p>For example, if you had 3 Mach bombs and 2 Facula bombs, they could either produce 3 Mach bombs and 5 Facula bombs, or 5 Mach bombs and 2 Facula bombs. The replication process can be changed each cycle. Second, you need to ensure that you have exactly the right number of Mach and Facula bombs to destroy the LAMBCHOP device. Too few, and the device might survive. Too many, and you might overload the mass capacitors and create a singularity at the heart of the space station - not good! And finally, you were only able to smuggle one of each type of bomb - one Mach, one Facula - aboard the ship when you arrived, so that’s all you have to start with. (Thus it may be impossible to deploy the bombs to destroy the LAMBCHOP, but that’s not going to stop you from trying!)</p>
<p>You need to know how many replication cycles (generations) it will take to generate the correct amount of bombs to destroy the LAMBCHOP. Write a function solution(M, F) where M and F are the number of Mach and Facula bombs needed. Return the fewest number of generations (as a string) that need to pass before you’ll have the exact number of bombs necessary to destroy the LAMBCHOP, or the string <code>"impossible"</code> if this can’t be done!</p>
<p>M and F will be string representations of positive integers no larger than <code>10^50</code>. For example, if M = “2” and F = “1”, one generation would need to pass, so the solution would be “1”. However, if M = “2” and F = “4”, it would not be possible.</p>
<pre><code>-- Java cases --  
Input:Solution.solution('4', '7')
Output: 4

Input:Solution.solution('2', '1')
Output: 1  
-- Python cases --  
Input:solution.solution('4', '7')
Output: 4

Input:solution.solution('2', '1')
Output: 1</code></pre>
<h3 id="my-solution-5">My Solution:</h3>
<p>The idea is to work backwards: can we get from target <code>(x=M, y=F)</code> to <code>(1,1)</code> (our initial state)? If we have more F bombs this iteration than M bombs, then we must have used the first replication strategy; and vice-versa. We can use division to calculate how many times we use this replication strategy until we switch.</p>
<p>Intuitively, we are trying to drive the ratio of bombs to <code>1:1</code>.</p>
<div class="sourceCode" id="cb13"><pre class="sourceCode py"><code class="sourceCode python"><span id="cb13-1"><a aria-hidden="true" href="#cb13-1" tabindex="-1"></a><span class="kw">def</span> solution(x, y):  </span>
<span id="cb13-2"><a aria-hidden="true" href="#cb13-2" tabindex="-1"></a>    x <span class="op">=</span> <span class="bu">int</span>(x)  </span>
<span id="cb13-3"><a aria-hidden="true" href="#cb13-3" tabindex="-1"></a>    y <span class="op">=</span> <span class="bu">int</span>(y)  </span>
<span id="cb13-4"><a aria-hidden="true" href="#cb13-4" tabindex="-1"></a>      </span>
<span id="cb13-5"><a aria-hidden="true" href="#cb13-5" tabindex="-1"></a>    start <span class="op">=</span> [x, y]  </span>
<span id="cb13-6"><a aria-hidden="true" href="#cb13-6" tabindex="-1"></a>    c <span class="op">=</span> <span class="dv">0</span>  </span>
<span id="cb13-7"><a aria-hidden="true" href="#cb13-7" tabindex="-1"></a>    <span class="cf">while</span> start[<span class="dv">0</span>] <span class="op">&gt;</span> <span class="dv">1</span> <span class="kw">or</span> start[<span class="dv">1</span>] <span class="op">&gt;</span> <span class="dv">1</span>:  </span>
<span id="cb13-8"><a aria-hidden="true" href="#cb13-8" tabindex="-1"></a>        x, y <span class="op">=</span> start  </span>
<span id="cb13-9"><a aria-hidden="true" href="#cb13-9" tabindex="-1"></a>        <span class="cf">if</span> x <span class="op">==</span> <span class="dv">0</span> <span class="kw">or</span> y <span class="op">==</span> <span class="dv">0</span>:  </span>
<span id="cb13-10"><a aria-hidden="true" href="#cb13-10" tabindex="-1"></a>            <span class="cf">return</span> <span class="st">"impossible"</span>  </span>
<span id="cb13-11"><a aria-hidden="true" href="#cb13-11" tabindex="-1"></a>        <span class="cf">if</span> x <span class="op">&gt;</span> y:  </span>
<span id="cb13-12"><a aria-hidden="true" href="#cb13-12" tabindex="-1"></a>            r <span class="op">=</span> x <span class="op">//</span> y  </span>
<span id="cb13-13"><a aria-hidden="true" href="#cb13-13" tabindex="-1"></a>            start <span class="op">=</span> [x <span class="op">-</span> r <span class="op">*</span> y, y]  </span>
<span id="cb13-14"><a aria-hidden="true" href="#cb13-14" tabindex="-1"></a>            c <span class="op">+=</span> r  </span>
<span id="cb13-15"><a aria-hidden="true" href="#cb13-15" tabindex="-1"></a>        <span class="cf">else</span>:  </span>
<span id="cb13-16"><a aria-hidden="true" href="#cb13-16" tabindex="-1"></a>            r <span class="op">=</span> y <span class="op">//</span> x  </span>
<span id="cb13-17"><a aria-hidden="true" href="#cb13-17" tabindex="-1"></a>            start <span class="op">=</span> [x, y <span class="op">-</span> r <span class="op">*</span> x]  </span>
<span id="cb13-18"><a aria-hidden="true" href="#cb13-18" tabindex="-1"></a>            c <span class="op">+=</span> r</span>
<span id="cb13-19"><a aria-hidden="true" href="#cb13-19" tabindex="-1"></a></span>
<span id="cb13-20"><a aria-hidden="true" href="#cb13-20" tabindex="-1"></a>    <span class="cf">return</span> <span class="bu">str</span>(c <span class="op">-</span> <span class="dv">1</span>)</span></code></pre></div>
<div class="callout callout--note" role="note">
<div class="callout__title">
NOTE
</div>
<div class="callout__body">
<p>At this point I was asked to share details with recruiters. They never responded.</p>
</div>
</div>
<h2 id="level-4a">Level 4a</h2>
<h4 id="running-with-bunnies">Running with Bunnies</h4>
<p>You and the bunny workers need to get out of this collapsing death trap of a space station – and fast! Unfortunately, some of the bunnies have been weakened by their long work shifts and can’t run very fast. Their friends are trying to help them, but this escape would go a lot faster if you also pitched in. The defensive bulkhead doors have begun to close, and if you don’t make it through in time, you’ll be trapped! You need to grab as many bunnies as you can and get through the bulkheads before they close. The time it takes to move from your starting point to all of the bunnies and to the bulkhead will be given to you in a square matrix of integers. Each row will tell you the time it takes to get to the start, first bunny, second bunny, …, last bunny, and the bulkhead in that order. The order of the rows follows the same pattern (start, each bunny, bulkhead). The bunnies can jump into your arms, so picking them up is instantaneous, and arriving at the bulkhead at the same time as it seals still allows for a successful, if dramatic, escape. (Don’t worry, any bunnies you don’t pick up will be able to escape with you since they no longer have to carry the ones you did pick up.) You can revisit different spots if you wish, and moving to the bulkhead doesn’t mean you have to immediately leave – you can move to and from the bulkhead to pick up additional bunnies if time permits.</p>
<p>In addition to spending time traveling between bunnies, some paths interact with the space station’s security checkpoints and add time back to the clock. Adding time to the clock will delay the closing of the bulkhead doors, and if the time goes back up to 0 or a positive number after the doors have already closed, it triggers the bulkhead to reopen. Therefore, it might be possible to walk in a circle and keep gaining time: that is, each time a path is traversed, the same amount of time is used or added.Write a function of the form <code>solution(times, time_limit)</code> to calculate the most bunnies you can pick up and which bunnies they are, while still escaping through the bulkhead before the doors close for good. If there are multiple sets of bunnies of the same size, return the set of bunnies with the lowest worker IDs (as indexes) in sorted order. The bunnies are represented as a sorted list by worker ID, with the first bunny being 0. There are at most 5 bunnies, and time_limit is a non-negative integer that is at most 999.</p>
<p>For instance, in the case of</p>
<pre><code>[  
    [0, 2, 2, 2, -1],  # 0 = Start  
    [9, 0, 2, 2, -1],  # 1 = Bunny 0  
    [9, 3, 0, 2, -1],  # 2 = Bunny 1  
    [9, 3, 2, 0, -1],  # 3 = Bunny 2  
    [9, 3, 2, 2,  0],  # 4 = Bulkhead
]</code></pre>
<p>and a time limit of 1, the five inner array rows designate the starting point, bunny 0, bunny 1, bunny 2, and the bulkhead door exit respectively. You could take the path:</p>
<pre><code>Start End Delta Time Status 
-      0    -    1    Bulkhead initially open   
0      4    -1   2  
4      2     2   0  
2      4    -1   1  
4      3     2  -1    Bulkhead closes   
3      4    -1   0    Bulkhead reopens; you and the bunnies exit</code></pre>
<p>With this solution, you would pick up bunnies 1 and 2. This is the best combination for this space station hallway, so the solution is <code>[1, 2]</code>.</p>
<pre><code>-- Java cases --  
Input:Solution.solution({{0, 1, 1, 1, 1}, {1, 0, 1, 1, 1}, {1, 1, 0, 1, 1}, {1, 1, 1, 0, 1}, {1, 1, 1, 1, 0}}, 3)
Output: [0, 1]

Input:Solution.solution({{0, 2, 2, 2, -1}, {9, 0, 2, 2, -1}, {9, 3, 0, 2, -1}, {9, 3, 2, 0, -1}, {9, 3, 2, 2, 0}}, 1)
Output: [1, 2]  

-- Python cases --  
Input:solution.solution([[0, 1, 1, 1, 1], [1, 0, 1, 1, 1], [1, 1, 0, 1, 1], [1, 1, 1, 0, 1], [1, 1, 1, 1, 0]], 3)
Output: [0, 1]

Input:solution.solution([[0, 2, 2, 2, -1], [9, 0, 2, 2, -1], [9, 3, 0, 2, -1], [9, 3, 2, 0, -1], [9, 3, 2, 2, 0]], 1)
Output: [1, 2]</code></pre>
<h3 id="my-solution-6">My Solution:</h3>
<p>Run Floyd–Warshall algorithm to find shortest paths between nodes.</p>
<ul>
<li>If a negative length cycle exists we have infinite time so we can pick up all bunnies.</li>
<li>If we can’t reach the END at all in the alloted time, return no bunnies</li>
<li>Otherwise brute force every possible set of bunnies and check if they can be picked up within the time limit (there are at most 5 anyways)</li>
</ul>
<div class="sourceCode" id="cb17"><pre class="sourceCode py"><code class="sourceCode python"><span id="cb17-1"><a aria-hidden="true" href="#cb17-1" tabindex="-1"></a><span class="kw">def</span> lexocompare(a, b):  </span>
<span id="cb17-2"><a aria-hidden="true" href="#cb17-2" tabindex="-1"></a>    a.sort()  </span>
<span id="cb17-3"><a aria-hidden="true" href="#cb17-3" tabindex="-1"></a>    b.sort()  </span>
<span id="cb17-4"><a aria-hidden="true" href="#cb17-4" tabindex="-1"></a>    <span class="cf">for</span> i <span class="kw">in</span> <span class="bu">range</span>(<span class="bu">len</span>(a)):  </span>
<span id="cb17-5"><a aria-hidden="true" href="#cb17-5" tabindex="-1"></a>        <span class="cf">if</span> a[i] <span class="op">==</span> b[i]: <span class="cf">continue</span>  </span>
<span id="cb17-6"><a aria-hidden="true" href="#cb17-6" tabindex="-1"></a>        <span class="cf">if</span> a[i] <span class="op">&lt;</span> b[i]: <span class="cf">return</span> <span class="va">True</span>  </span>
<span id="cb17-7"><a aria-hidden="true" href="#cb17-7" tabindex="-1"></a>        <span class="cf">return</span> <span class="va">False</span>  </span>
<span id="cb17-8"><a aria-hidden="true" href="#cb17-8" tabindex="-1"></a>    <span class="cf">return</span> <span class="va">True</span>  </span>
<span id="cb17-9"><a aria-hidden="true" href="#cb17-9" tabindex="-1"></a>      </span>
<span id="cb17-10"><a aria-hidden="true" href="#cb17-10" tabindex="-1"></a>INF <span class="op">=</span> <span class="bu">float</span>(<span class="st">"inf"</span>)</span>
<span id="cb17-11"><a aria-hidden="true" href="#cb17-11" tabindex="-1"></a></span>
<span id="cb17-12"><a aria-hidden="true" href="#cb17-12" tabindex="-1"></a><span class="kw">def</span> floyd(times):  </span>
<span id="cb17-13"><a aria-hidden="true" href="#cb17-13" tabindex="-1"></a>    V <span class="op">=</span> <span class="bu">len</span>(times)  </span>
<span id="cb17-14"><a aria-hidden="true" href="#cb17-14" tabindex="-1"></a>    dist <span class="op">=</span> [[x <span class="cf">for</span> x <span class="kw">in</span> y] <span class="cf">for</span> y <span class="kw">in</span> times]  </span>
<span id="cb17-15"><a aria-hidden="true" href="#cb17-15" tabindex="-1"></a>    <span class="cf">for</span> k <span class="kw">in</span> <span class="bu">range</span>(V):  </span>
<span id="cb17-16"><a aria-hidden="true" href="#cb17-16" tabindex="-1"></a>        <span class="cf">for</span> i <span class="kw">in</span> <span class="bu">range</span>(V):  </span>
<span id="cb17-17"><a aria-hidden="true" href="#cb17-17" tabindex="-1"></a>            <span class="cf">for</span> j <span class="kw">in</span> <span class="bu">range</span>(V):  </span>
<span id="cb17-18"><a aria-hidden="true" href="#cb17-18" tabindex="-1"></a>                <span class="cf">if</span> dist[i][j] <span class="op">&gt;</span> dist[i][k] <span class="op">+</span> dist[k][j]:  </span>
<span id="cb17-19"><a aria-hidden="true" href="#cb17-19" tabindex="-1"></a>                    dist[i][j] <span class="op">=</span> dist[i][k] <span class="op">+</span> dist[k][j]  </span>
<span id="cb17-20"><a aria-hidden="true" href="#cb17-20" tabindex="-1"></a>    <span class="cf">return</span> dist</span>
<span id="cb17-21"><a aria-hidden="true" href="#cb17-21" tabindex="-1"></a></span>
<span id="cb17-22"><a aria-hidden="true" href="#cb17-22" tabindex="-1"></a><span class="kw">def</span> solution(times, time_limit):  </span>
<span id="cb17-23"><a aria-hidden="true" href="#cb17-23" tabindex="-1"></a>    <span class="cf">if</span> <span class="bu">len</span>(times) <span class="op">==</span> <span class="dv">2</span>:  </span>
<span id="cb17-24"><a aria-hidden="true" href="#cb17-24" tabindex="-1"></a>        <span class="cf">return</span> []  </span>
<span id="cb17-25"><a aria-hidden="true" href="#cb17-25" tabindex="-1"></a>      </span>
<span id="cb17-26"><a aria-hidden="true" href="#cb17-26" tabindex="-1"></a>    V <span class="op">=</span> <span class="bu">len</span>(times)  </span>
<span id="cb17-27"><a aria-hidden="true" href="#cb17-27" tabindex="-1"></a>    to_visit <span class="op">=</span> [[ <span class="dv">0</span>, time_limit, [] ]] <span class="co"># location, time left, bunnies picked up  </span></span>
<span id="cb17-28"><a aria-hidden="true" href="#cb17-28" tabindex="-1"></a>    END <span class="op">=</span> V <span class="op">-</span> <span class="dv">1</span>  </span>
<span id="cb17-29"><a aria-hidden="true" href="#cb17-29" tabindex="-1"></a>    BUNNY_COUNT <span class="op">=</span> V <span class="op">-</span> <span class="dv">2</span>  </span>
<span id="cb17-30"><a aria-hidden="true" href="#cb17-30" tabindex="-1"></a>    best <span class="op">=</span> []  </span>
<span id="cb17-31"><a aria-hidden="true" href="#cb17-31" tabindex="-1"></a>      </span>
<span id="cb17-32"><a aria-hidden="true" href="#cb17-32" tabindex="-1"></a>    allowance <span class="op">=</span> floyd(times)  </span>
<span id="cb17-33"><a aria-hidden="true" href="#cb17-33" tabindex="-1"></a>      </span>
<span id="cb17-34"><a aria-hidden="true" href="#cb17-34" tabindex="-1"></a>    <span class="co"># Neg cycle  </span></span>
<span id="cb17-35"><a aria-hidden="true" href="#cb17-35" tabindex="-1"></a>    <span class="cf">for</span> v <span class="kw">in</span> <span class="bu">range</span>(V):  </span>
<span id="cb17-36"><a aria-hidden="true" href="#cb17-36" tabindex="-1"></a>        <span class="cf">if</span> allowance[v][v] <span class="op">&lt;</span> <span class="dv">0</span>:  </span>
<span id="cb17-37"><a aria-hidden="true" href="#cb17-37" tabindex="-1"></a>            <span class="cf">return</span> <span class="bu">range</span>(BUNNY_COUNT)  </span>
<span id="cb17-38"><a aria-hidden="true" href="#cb17-38" tabindex="-1"></a>           </span>
<span id="cb17-39"><a aria-hidden="true" href="#cb17-39" tabindex="-1"></a>    <span class="co"># Can't go anywhere  </span></span>
<span id="cb17-40"><a aria-hidden="true" href="#cb17-40" tabindex="-1"></a>    <span class="cf">if</span> allowance[<span class="dv">0</span>][END] <span class="op">&gt;</span> time_limit:  </span>
<span id="cb17-41"><a aria-hidden="true" href="#cb17-41" tabindex="-1"></a>        <span class="cf">return</span> []</span>
<span id="cb17-42"><a aria-hidden="true" href="#cb17-42" tabindex="-1"></a></span>
<span id="cb17-43"><a aria-hidden="true" href="#cb17-43" tabindex="-1"></a>    <span class="im">import</span> itertools  </span>
<span id="cb17-44"><a aria-hidden="true" href="#cb17-44" tabindex="-1"></a>    brange <span class="op">=</span> <span class="bu">range</span>(BUNNY_COUNT)  </span>
<span id="cb17-45"><a aria-hidden="true" href="#cb17-45" tabindex="-1"></a>      </span>
<span id="cb17-46"><a aria-hidden="true" href="#cb17-46" tabindex="-1"></a>    <span class="kw">def</span> valid(pattern):  </span>
<span id="cb17-47"><a aria-hidden="true" href="#cb17-47" tabindex="-1"></a>        time <span class="op">=</span> time_limit  </span>
<span id="cb17-48"><a aria-hidden="true" href="#cb17-48" tabindex="-1"></a>        start <span class="op">=</span> <span class="dv">0</span>  </span>
<span id="cb17-49"><a aria-hidden="true" href="#cb17-49" tabindex="-1"></a>        <span class="cf">for</span> p <span class="kw">in</span> pattern:  </span>
<span id="cb17-50"><a aria-hidden="true" href="#cb17-50" tabindex="-1"></a>            time <span class="op">-=</span> allowance[start][p <span class="op">+</span> <span class="dv">1</span>]  </span>
<span id="cb17-51"><a aria-hidden="true" href="#cb17-51" tabindex="-1"></a>            start <span class="op">=</span> p <span class="op">+</span> <span class="dv">1</span>  </span>
<span id="cb17-52"><a aria-hidden="true" href="#cb17-52" tabindex="-1"></a>        time <span class="op">-=</span> allowance[start][END]  </span>
<span id="cb17-53"><a aria-hidden="true" href="#cb17-53" tabindex="-1"></a>        <span class="cf">return</span> time <span class="op">&gt;=</span> <span class="dv">0</span>  </span>
<span id="cb17-54"><a aria-hidden="true" href="#cb17-54" tabindex="-1"></a>      </span>
<span id="cb17-55"><a aria-hidden="true" href="#cb17-55" tabindex="-1"></a>    <span class="cf">for</span> b <span class="kw">in</span> <span class="bu">range</span>(<span class="dv">1</span>, BUNNY_COUNT <span class="op">+</span> <span class="dv">1</span>):  </span>
<span id="cb17-56"><a aria-hidden="true" href="#cb17-56" tabindex="-1"></a>        patterns <span class="op">=</span> itertools.permutations(brange, b)  </span>
<span id="cb17-57"><a aria-hidden="true" href="#cb17-57" tabindex="-1"></a>        <span class="cf">for</span> pattern <span class="kw">in</span> patterns:  </span>
<span id="cb17-58"><a aria-hidden="true" href="#cb17-58" tabindex="-1"></a>            <span class="cf">if</span> valid(pattern):  </span>
<span id="cb17-59"><a aria-hidden="true" href="#cb17-59" tabindex="-1"></a>                best <span class="op">=</span> <span class="bu">list</span>(<span class="bu">sorted</span>(pattern))  </span>
<span id="cb17-60"><a aria-hidden="true" href="#cb17-60" tabindex="-1"></a>                <span class="cf">break</span>  </span>
<span id="cb17-61"><a aria-hidden="true" href="#cb17-61" tabindex="-1"></a>    <span class="cf">return</span> best</span>
<span id="cb17-62"><a aria-hidden="true" href="#cb17-62" tabindex="-1"></a></span>
<span id="cb17-63"><a aria-hidden="true" href="#cb17-63" tabindex="-1"></a>    <span class="co">"""while len(to_visit):  </span></span>
<span id="cb17-64"><a aria-hidden="true" href="#cb17-64" tabindex="-1"></a><span class="co">        loc, time, bunnies = to_visit[0]  </span></span>
<span id="cb17-65"><a aria-hidden="true" href="#cb17-65" tabindex="-1"></a><span class="co">        to_visit = to_visit[1:]  </span></span>
<span id="cb17-66"><a aria-hidden="true" href="#cb17-66" tabindex="-1"></a><span class="co">       </span></span>
<span id="cb17-67"><a aria-hidden="true" href="#cb17-67" tabindex="-1"></a><span class="co">        if loc == </span><span class="re">END</span><span class="co">:  </span></span>
<span id="cb17-68"><a aria-hidden="true" href="#cb17-68" tabindex="-1"></a><span class="co">            if len(bunnies) &gt; len(best):  </span></span>
<span id="cb17-69"><a aria-hidden="true" href="#cb17-69" tabindex="-1"></a><span class="co">                best = bunnies  </span></span>
<span id="cb17-70"><a aria-hidden="true" href="#cb17-70" tabindex="-1"></a><span class="co">            if len(bunnies) == len(best) and lexocompare(bunnies, best):  </span></span>
<span id="cb17-71"><a aria-hidden="true" href="#cb17-71" tabindex="-1"></a><span class="co">                best = bunnies  </span></span>
<span id="cb17-72"><a aria-hidden="true" href="#cb17-72" tabindex="-1"></a><span class="co">            if len(bunnies) == BUNNY_COUNT:  </span></span>
<span id="cb17-73"><a aria-hidden="true" href="#cb17-73" tabindex="-1"></a><span class="co">                break  </span></span>
<span id="cb17-74"><a aria-hidden="true" href="#cb17-74" tabindex="-1"></a><span class="co">       </span></span>
<span id="cb17-75"><a aria-hidden="true" href="#cb17-75" tabindex="-1"></a><span class="co">        if allowance[loc][</span><span class="re">END</span><span class="co">] &lt;= time:  </span></span>
<span id="cb17-76"><a aria-hidden="true" href="#cb17-76" tabindex="-1"></a><span class="co">            for i in range(V):  </span></span>
<span id="cb17-77"><a aria-hidden="true" href="#cb17-77" tabindex="-1"></a><span class="co">                if i == loc: continue # Don't visit self  </span></span>
<span id="cb17-78"><a aria-hidden="true" href="#cb17-78" tabindex="-1"></a><span class="co">           </span></span>
<span id="cb17-79"><a aria-hidden="true" href="#cb17-79" tabindex="-1"></a><span class="co">                # If possible to get to end at next node  </span></span>
<span id="cb17-80"><a aria-hidden="true" href="#cb17-80" tabindex="-1"></a><span class="co">                if time - times[loc][i] &gt;= allowance[i][</span><span class="re">END</span><span class="co">]:  </span></span>
<span id="cb17-81"><a aria-hidden="true" href="#cb17-81" tabindex="-1"></a><span class="co">                    n = []  </span></span>
<span id="cb17-82"><a aria-hidden="true" href="#cb17-82" tabindex="-1"></a><span class="co">                    if i &gt; 0 and i &lt; </span><span class="re">END</span><span class="co"> and i - 1 not in bunnies:  </span></span>
<span id="cb17-83"><a aria-hidden="true" href="#cb17-83" tabindex="-1"></a><span class="co">                        n = [i - 1]  </span></span>
<span id="cb17-84"><a aria-hidden="true" href="#cb17-84" tabindex="-1"></a><span class="co">                    to_visit.append([i, time - times[loc][i], bunnies + n])  </span></span>
<span id="cb17-85"><a aria-hidden="true" href="#cb17-85" tabindex="-1"></a><span class="co">    return sorted(best)"""</span></span>
<span id="cb17-86"><a aria-hidden="true" href="#cb17-86" tabindex="-1"></a></span>
<span id="cb17-87"><a aria-hidden="true" href="#cb17-87" tabindex="-1"></a><span class="bu">print</span>(solution([[<span class="dv">0</span>, <span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">1</span>], [<span class="dv">1</span>, <span class="dv">0</span>, <span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">1</span>], [<span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">0</span>, <span class="dv">1</span>, <span class="dv">1</span>], [<span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">0</span>, <span class="dv">1</span>], [<span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">0</span>]], <span class="dv">3</span>))  </span>
<span id="cb17-88"><a aria-hidden="true" href="#cb17-88" tabindex="-1"></a><span class="co"># [0, 1]</span></span>
<span id="cb17-89"><a aria-hidden="true" href="#cb17-89" tabindex="-1"></a></span>
<span id="cb17-90"><a aria-hidden="true" href="#cb17-90" tabindex="-1"></a><span class="bu">print</span>(solution([[<span class="dv">0</span>, <span class="dv">2</span>, <span class="dv">2</span>, <span class="dv">2</span>, <span class="op">-</span><span class="dv">1</span>], [<span class="dv">9</span>, <span class="dv">0</span>, <span class="dv">2</span>, <span class="dv">2</span>, <span class="op">-</span><span class="dv">1</span>], [<span class="dv">9</span>, <span class="dv">3</span>, <span class="dv">0</span>, <span class="dv">2</span>, <span class="op">-</span><span class="dv">1</span>], [<span class="dv">9</span>, <span class="dv">3</span>, <span class="dv">2</span>, <span class="dv">0</span>, <span class="op">-</span><span class="dv">1</span>], [<span class="dv">9</span>, <span class="dv">3</span>, <span class="dv">2</span>, <span class="dv">2</span>, <span class="dv">0</span>]], <span class="dv">1</span>))</span>
<span id="cb17-91"><a aria-hidden="true" href="#cb17-91" tabindex="-1"></a><span class="co"># [1, 2]</span></span>
<span id="cb17-92"><a aria-hidden="true" href="#cb17-92" tabindex="-1"></a></span>
<span id="cb17-93"><a aria-hidden="true" href="#cb17-93" tabindex="-1"></a><span class="bu">print</span>(solution([  </span>
<span id="cb17-94"><a aria-hidden="true" href="#cb17-94" tabindex="-1"></a>    [<span class="dv">0</span>, <span class="dv">1</span>, <span class="dv">100</span>],  </span>
<span id="cb17-95"><a aria-hidden="true" href="#cb17-95" tabindex="-1"></a>    [<span class="op">-</span><span class="dv">5</span>, <span class="dv">0</span>, <span class="dv">100</span>],  </span>
<span id="cb17-96"><a aria-hidden="true" href="#cb17-96" tabindex="-1"></a>    [<span class="dv">9</span>, <span class="dv">3</span>, <span class="dv">100</span>]  </span>
<span id="cb17-97"><a aria-hidden="true" href="#cb17-97" tabindex="-1"></a>], <span class="dv">1</span>))</span>
<span id="cb17-98"><a aria-hidden="true" href="#cb17-98" tabindex="-1"></a></span>
<span id="cb17-99"><a aria-hidden="true" href="#cb17-99" tabindex="-1"></a><span class="bu">print</span>(solution([[<span class="dv">0</span>, <span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">1</span>], [<span class="dv">1</span>, <span class="dv">0</span>, <span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">1</span>], [<span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">0</span>, <span class="dv">1</span>, <span class="dv">1</span>], [<span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">0</span>, <span class="dv">1</span>], [<span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">1</span>, <span class="dv">0</span>]]  , <span class="dv">1</span>))</span></code></pre></div>
<p>Commented out code doesn’t work because it may not check every permutation of bunny visits, use allowance</p>
<h2 id="level-4b">Level 4b</h2>
<h4 id="free-the-bunny-workers">Free the Bunny Workers</h4>
<p>You need to free the bunny workers before Commander Lambda’s space station explodes! Unfortunately, the Commander was very careful with the highest-value workers – they all work in separate, maximum-security work rooms. The rooms are opened by putting keys into each console, then pressing the open button on each console simultaneously. When the open button is pressed, each key opens its corresponding lock on the work room. So, the union of the keys in all of the consoles must be all of the keys. The scheme may require multiple copies of one key given to different minions.</p>
<p>The consoles are far enough apart that a separate minion is needed for each one. Fortunately, you have already relieved some bunnies to aid you - and even better, you were able to steal the keys while you were working as Commander Lambda’s assistant. The problem is, you don’t know which keys to use at which consoles. The consoles are programmed to know which keys each minion had, to prevent someone from just stealing all of the keys and using them blindly. There are signs by the consoles saying how many minions had some keys for the set of consoles. You suspect that Commander Lambda has a systematic way to decide which keys to give to each minion such that they could use the consoles.</p>
<p>You need to figure out the scheme that Commander Lambda used to distribute the keys. You know how many minions had keys, and how many consoles are by each work room. You know that Command Lambda wouldn’t issue more keys than necessary (beyond what the key distribution scheme requires), and that you need as many bunnies with keys as there are consoles to open the work room.</p>
<p>Given the number of bunnies available and the number of locks required to open a work room, write a function solution(num_buns, num_required) which returns a specification of how to distribute the keys such that any num_required bunnies can open the locks, but no group of (num_required - 1) bunnies can.</p>
<p>Each lock is numbered starting from 0. The keys are numbered the same as the lock they open (so for a duplicate key, the number will repeat, since it opens the same lock). For a given bunny, the keys they get is represented as a sorted list of the numbers for the keys. To cover all of the bunnies, the final solution is represented by a sorted list of each individual bunny’s list of keys. Find the lexicographically least such key distribution - that is, the first bunny should have keys sequentially starting from 0.</p>
<p>num_buns will always be between 1 and 9, and num_required will always be between 0 and 9 (both inclusive). For example, if you had 3 bunnies and required only 1 of them to open the cell, you would give each bunny the same key such that any of the 3 of them would be able to open it, like so:</p>
<pre><code>[  
[0],  
[0],  
[0],  
]  </code></pre>
<p>If you had 2 bunnies and required both of them to open the cell, they would receive different keys (otherwise they wouldn’t both actually be required), and your solution would be as follows:</p>
<pre><code>[  
[0],  
[1],  
]  </code></pre>
<p>Finally, if you had 3 bunnies and required 2 of them to open the cell, then any 2 of the 3 bunnies should have all of the keys necessary to open the cell, but no single bunny would be able to do it. Thus, the solution would be:</p>
<pre><code>[  
[0, 1],  
[0, 2],  
[1, 2],  
]</code></pre>
<h3 id="test-cases-1">Test Cases</h3>
<pre><code>-- Python cases --  
Input:  
solution.solution(4, 4)  
Output:  
    [[0], [1], [2], [3]]

Input:  
solution.solution(5, 3)  
Output:  
    [[0, 1, 2, 3, 4, 5], [0, 1, 2, 6, 7, 8], [0, 3, 4, 6, 7, 9], [1, 3, 5, 6, 8, 9], [2, 4, 5, 7, 8, 9]]

Input:  
solution.solution(2, 1)  
Output:  
    [[0], [0]]

-- Java cases --  
Input:  
Solution.solution(2, 1)  
Output:  
    [[0], [0]]

Input:  
Solution.solution(4, 4)  
Output:  
    [[0], [1], [2], [3]]

Input:  
Solution.solution(5, 3)  
Output:  
    [[0, 1, 2, 3, 4, 5], [0, 1, 2, 6, 7, 8], [0, 3, 4, 6, 7, 9], [1, 3, 5, 6, 8, 9], [2, 4, 5, 7, 8, 9]]</code></pre>
<h3 id="my-solution-7">My Solution:</h3>
<p>Image a grid where each row represents a bunny and each column represents a key. The number of cols has to be at least <code>1 + ceil(lg(B))</code> (will make sense later). For example, if we had 5 bunnies, we would need 4 types of keys (labeled <code>0 1 2 3</code>). We can create the grid:</p>
<pre><code>B0 0 1 2 3
B1 0 1 2 3
B2 0 1 2 3
B3 0 1 2 3
B4 0 1 2 3
B5 0 1 2 3</code></pre>
<p>Now we want to make sure each bunny only <code>required_keys - 1</code> keys. We can imagine this as disabling some of the keys in the grid for each bunny (disabled keys marked _). Ie suppose <code>required_keys = 3</code>, so each bunny will have 2 keys:</p>
<pre><code>B0 0 1 _ _
B1 0 _ 2 _
B2 0 _ _ 3
B3 _ 1 2 _
B4 _ 1 _ 3
B5 _ _ 2 3</code></pre>
<p>Now each bunny only has 2 keys (1 less than required to unlock).</p>
<p>We pattern we disabled them was simply counting up in binary and keeping only numbers with <code>required_keys - 1</code> bits toggled to <code>1</code>. This guarantees any two key patterns bitwise <code>OR</code>ed together results has at least <code>required_keys</code> bits toggled to <code>1</code>. This is also why the number of keys required had to do with <code>lg(B)</code>.</p>
<div class="sourceCode" id="cb24"><pre class="sourceCode py"><code class="sourceCode python"><span id="cb24-1"><a aria-hidden="true" href="#cb24-1" tabindex="-1"></a><span class="kw">def</span> solution(num_buns, num_required):  </span>
<span id="cb24-2"><a aria-hidden="true" href="#cb24-2" tabindex="-1"></a>    <span class="co"># Case 1: num_buns == num_required, 1 key per bunny  </span></span>
<span id="cb24-3"><a aria-hidden="true" href="#cb24-3" tabindex="-1"></a>    <span class="cf">if</span> num_buns <span class="op">==</span> num_required:  </span>
<span id="cb24-4"><a aria-hidden="true" href="#cb24-4" tabindex="-1"></a>        <span class="cf">return</span> [[x] <span class="cf">for</span> x <span class="kw">in</span> <span class="bu">range</span>(num_required)]</span>
<span id="cb24-5"><a aria-hidden="true" href="#cb24-5" tabindex="-1"></a></span>
<span id="cb24-6"><a aria-hidden="true" href="#cb24-6" tabindex="-1"></a>    <span class="co"># Case 2: num buns &gt; num_required  </span></span>
<span id="cb24-7"><a aria-hidden="true" href="#cb24-7" tabindex="-1"></a>    <span class="cf">if</span> num_buns <span class="op">&gt;</span> num_required:  </span>
<span id="cb24-8"><a aria-hidden="true" href="#cb24-8" tabindex="-1"></a>        <span class="cf">if</span> num_required <span class="op">==</span> <span class="dv">1</span>:  </span>
<span id="cb24-9"><a aria-hidden="true" href="#cb24-9" tabindex="-1"></a>            <span class="cf">return</span> [[<span class="dv">0</span>] <span class="cf">for</span> _ <span class="kw">in</span> <span class="bu">range</span>(num_buns)]  </span>
<span id="cb24-10"><a aria-hidden="true" href="#cb24-10" tabindex="-1"></a>           </span>
<span id="cb24-11"><a aria-hidden="true" href="#cb24-11" tabindex="-1"></a>        largest_bin_n_ones <span class="op">=</span> <span class="dv">0</span>  </span>
<span id="cb24-12"><a aria-hidden="true" href="#cb24-12" tabindex="-1"></a>        n, cols <span class="op">=</span> <span class="dv">0</span>, []  </span>
<span id="cb24-13"><a aria-hidden="true" href="#cb24-13" tabindex="-1"></a>       </span>
<span id="cb24-14"><a aria-hidden="true" href="#cb24-14" tabindex="-1"></a>        <span class="cf">while</span> <span class="bu">len</span>(<span class="bu">bin</span>(n)) <span class="op">-</span> <span class="dv">2</span> <span class="op">&lt;=</span> num_buns:  </span>
<span id="cb24-15"><a aria-hidden="true" href="#cb24-15" tabindex="-1"></a>            <span class="cf">if</span> <span class="bu">bin</span>(n)[<span class="dv">2</span>:].count(<span class="st">"1"</span>) <span class="op">==</span> num_required <span class="op">-</span> <span class="dv">1</span>:  </span>
<span id="cb24-16"><a aria-hidden="true" href="#cb24-16" tabindex="-1"></a>                largest_bin_n_ones <span class="op">=</span> n  </span>
<span id="cb24-17"><a aria-hidden="true" href="#cb24-17" tabindex="-1"></a>                cols.append(n)  </span>
<span id="cb24-18"><a aria-hidden="true" href="#cb24-18" tabindex="-1"></a>            n <span class="op">+=</span> <span class="dv">1</span>  </span>
<span id="cb24-19"><a aria-hidden="true" href="#cb24-19" tabindex="-1"></a>       </span>
<span id="cb24-20"><a aria-hidden="true" href="#cb24-20" tabindex="-1"></a>        grid <span class="op">=</span> [<span class="bu">range</span>(<span class="bu">len</span>(cols)) <span class="cf">for</span> _ <span class="kw">in</span> <span class="bu">range</span>(num_buns)]  </span>
<span id="cb24-21"><a aria-hidden="true" href="#cb24-21" tabindex="-1"></a>        rows <span class="op">=</span> []  </span>
<span id="cb24-22"><a aria-hidden="true" href="#cb24-22" tabindex="-1"></a>        <span class="cf">for</span> j <span class="kw">in</span> <span class="bu">range</span>(num_buns):  </span>
<span id="cb24-23"><a aria-hidden="true" href="#cb24-23" tabindex="-1"></a>            row <span class="op">=</span> []  </span>
<span id="cb24-24"><a aria-hidden="true" href="#cb24-24" tabindex="-1"></a>            <span class="cf">for</span> i, col <span class="kw">in</span> <span class="bu">enumerate</span>(cols):  </span>
<span id="cb24-25"><a aria-hidden="true" href="#cb24-25" tabindex="-1"></a>                <span class="cf">if</span> <span class="bu">bin</span>(col)[<span class="dv">2</span>:].zfill(num_buns)[j] <span class="op">!=</span> <span class="st">"1"</span>:  </span>
<span id="cb24-26"><a aria-hidden="true" href="#cb24-26" tabindex="-1"></a>                    row.append(grid[j][i])  </span>
<span id="cb24-27"><a aria-hidden="true" href="#cb24-27" tabindex="-1"></a>            rows.append(row)  </span>
<span id="cb24-28"><a aria-hidden="true" href="#cb24-28" tabindex="-1"></a>        <span class="cf">return</span> rows</span>
<span id="cb24-29"><a aria-hidden="true" href="#cb24-29" tabindex="-1"></a></span>
<span id="cb24-30"><a aria-hidden="true" href="#cb24-30" tabindex="-1"></a><span class="bu">print</span>(solution(<span class="dv">4</span>, <span class="dv">4</span>))  </span>
<span id="cb24-31"><a aria-hidden="true" href="#cb24-31" tabindex="-1"></a><span class="co">#[[0], [1], [2], [3]]</span></span>
<span id="cb24-32"><a aria-hidden="true" href="#cb24-32" tabindex="-1"></a></span>
<span id="cb24-33"><a aria-hidden="true" href="#cb24-33" tabindex="-1"></a><span class="bu">print</span>(solution(<span class="dv">5</span>, <span class="dv">3</span>))  </span>
<span id="cb24-34"><a aria-hidden="true" href="#cb24-34" tabindex="-1"></a><span class="co"># [[0, 1, 2, 3, 4, 5], [0, 1, 2, 6, 7, 8], [0, 3, 4, 6, 7, 9], [1, 3, 5, 6, 8, 9], [2, 4, 5, 7, 8, 9]]  </span></span>
<span id="cb24-35"><a aria-hidden="true" href="#cb24-35" tabindex="-1"></a><span class="bu">print</span>(<span class="st">"</span><span class="ch">\\\\</span><span class="st">n</span><span class="ch">\\\\</span><span class="st">n"</span>)  </span>
<span id="cb24-36"><a aria-hidden="true" href="#cb24-36" tabindex="-1"></a><span class="bu">print</span>(solution(<span class="dv">2</span>, <span class="dv">1</span>))  </span>
<span id="cb24-37"><a aria-hidden="true" href="#cb24-37" tabindex="-1"></a><span class="co"># [[0], [0]]</span></span>
<span id="cb24-38"><a aria-hidden="true" href="#cb24-38" tabindex="-1"></a></span>
<span id="cb24-39"><a aria-hidden="true" href="#cb24-39" tabindex="-1"></a><span class="bu">print</span>(solution(<span class="dv">3</span>, <span class="dv">2</span>))  </span>
<span id="cb24-40"><a aria-hidden="true" href="#cb24-40" tabindex="-1"></a><span class="co"># [[0, 1],[0, 2],[1, 2],]</span></span></code></pre></div>
<h2 id="level-5">Level 5</h2>
<h4 id="expanding-nebula">Expanding Nebula</h4>
<p>You’ve escaped Commander Lambda’s exploding space station along with numerous escape pods full of bunnies. But – oh no! – one of the escape pods has flown into a nearby nebula, causing you to lose track of it. You start monitoring the nebula, but unfortunately, just a moment too late to find where the pod went. However, you do find that the gas of the steadily expanding nebula follows a simple pattern, meaning that you should be able to determine the previous state of the gas and narrow down where you might find the pod.</p>
<p>From the scans of the nebula, you have found that it is very flat and distributed in distinct patches, so you can model it as a 2D grid. You find that the current existence of gas in a cell of the grid is determined exactly by its 4 nearby cells, specifically, (1) that cell, (2) the cell below it, (3) the cell to the right of it, and (4) the cell below and to the right of it. If, in the current state, exactly 1 of those 4 cells in the 2x2 block has gas, then it will also have gas in the next state. Otherwise, the cell will be empty in the next state.</p>
<p>For example, let’s say the previous state of the grid (p) was:</p>
<pre><code>.O..  
..O.  
...O  
O...</code></pre>
<p>To see how this grid will change to become the current grid (c) over the next time step, consider the 2x2 blocks of cells around each cell. Of the 2x2 block of <code>[p[0][0], p[0][1], p[1][0], p[1][1]]</code>, only <code>p[0][1]</code> has gas in it, which means this 2x2 block would become cell <code>c[0][0]</code> with gas in the next time step:</p>
<pre><code>.O -&gt; O  
..</code></pre>
<p>Likewise, in the next 2x2 block to the right consisting of <code>[p[0][1], p[0][2], p[1][1], p[1][2]]</code>, two of the containing cells have gas, so in the next state of the grid, <code>c[0][1]</code> will NOT have gas:</p>
<pre><code>O. -&gt; .  
.O</code></pre>
<p>Following this pattern to its conclusion, from the previous state p, the current state of the grid c will be:</p>
<pre><code>O.O  
.O.  
O.O</code></pre>
<p>Note that the resulting output will have 1 fewer row and column, since the bottom and rightmost cells do not have a cell below and to the right of them, respectively.</p>
<p>Write a function solution(g) where g is an array of array of bools saying whether there is gas in each cell (the current scan of the nebula), and return an int with the number of possible previous states that could have resulted in that grid after 1 time step. For instance, if the function were given the current state c above, it would deduce that the possible previous states were p (given above) as well as its horizontal and vertical reflections, and would return 4. The width of the grid will be between 3 and 50 inclusive, and the height of the grid will be between 3 and 9 inclusive. The solution will always be less than one billion (10^9).</p>
<h3 id="test-cases-2">Test cases</h3>
<pre><code>-- Java cases --  
Input:  
Solution.solution({{true, false, true}, {false, true, false}, {true, false, true}})  
Output:  
    4

Input:  
Solution.solution({{true, true, false, true, false, true, false, true, true, false}, {true, true, false, false, false, false, true, true, true, false}, {true, true, false, false, false, false, false, false, false, true}, {false, true, false, false, false, false, true, true, false, false}})  
Output:  
    11567

Input:  
Solution.solution({{true, false, true, false, false, true, true, true}, {true, false, true, false, false, false, true, false}, {true, true, true, false, false, false, true, false}, {true, false, true, false, false, false, true, false}, {true, false, true, false, false, true, true, true}}  
Output:  
    254

-- Python cases --  
Input:  
solution.solution([[True, True, False, True, False, True, False, True, True, False], [True, True, False, False, False, False, True, True, True, False], [True, True, False, False, False, False, False, False, False, True], [False, True, False, False, False, False, True, True, False, False]])  
Output:  
    11567

Input:  
solution.solution([[True, False, True], [False, True, False], [True, False, True]])  
Output:  
    4

Input:  
solution.solution([[True, False, True, False, False, True, True, True], [True, False, True, False, False, False, True, False], [True, True, True, False, False, False, True, False], [True, False, True, False, False, False, True, False], [True, False, True, False, False, True, True, True]])  
Output:  
    254</code></pre>
<h3 id="my-solution-8">My Solution:</h3>
<div class="callout callout--warn" role="note">
<div class="callout__title">
Warn
</div>
<div class="callout__body">
<p>NGL it’s been two years I forgot how this solution worked. A high level overview is it computes a list of possible states that result in each column, then counts possible paths scanning left to right.</p>
</div>
</div>
<div class="sourceCode" id="cb30"><pre class="sourceCode py"><code class="sourceCode python"><span id="cb30-1"><a aria-hidden="true" href="#cb30-1" tabindex="-1"></a>ZEROS <span class="op">=</span> [] <span class="co"># All 2x2 states that lead to zero  </span></span>
<span id="cb30-2"><a aria-hidden="true" href="#cb30-2" tabindex="-1"></a>ZEROS.append([[<span class="dv">0</span> ,<span class="dv">0</span>], [<span class="dv">0</span>, <span class="dv">0</span>]])  </span>
<span id="cb30-3"><a aria-hidden="true" href="#cb30-3" tabindex="-1"></a>ZEROS.append([[<span class="dv">1</span>, <span class="dv">1</span>], [<span class="dv">0</span>, <span class="dv">0</span>]])  </span>
<span id="cb30-4"><a aria-hidden="true" href="#cb30-4" tabindex="-1"></a>ZEROS.append([[<span class="dv">1</span>, <span class="dv">0</span>], [<span class="dv">1</span>, <span class="dv">0</span>]])  </span>
<span id="cb30-5"><a aria-hidden="true" href="#cb30-5" tabindex="-1"></a>ZEROS.append([[<span class="dv">0</span>, <span class="dv">0</span>], [<span class="dv">1</span>, <span class="dv">1</span>]])  </span>
<span id="cb30-6"><a aria-hidden="true" href="#cb30-6" tabindex="-1"></a>ZEROS.append([[<span class="dv">0</span>, <span class="dv">1</span>], [<span class="dv">0</span>, <span class="dv">1</span>]])  </span>
<span id="cb30-7"><a aria-hidden="true" href="#cb30-7" tabindex="-1"></a>ZEROS.append([[<span class="dv">1</span>, <span class="dv">0</span>], [<span class="dv">0</span>, <span class="dv">1</span>]])  </span>
<span id="cb30-8"><a aria-hidden="true" href="#cb30-8" tabindex="-1"></a>ZEROS.append([[<span class="dv">0</span>, <span class="dv">1</span>], [<span class="dv">1</span>, <span class="dv">0</span>]])  </span>
<span id="cb30-9"><a aria-hidden="true" href="#cb30-9" tabindex="-1"></a>ZEROS.append([[<span class="dv">1</span>, <span class="dv">1</span>], [<span class="dv">1</span>, <span class="dv">0</span>]])  </span>
<span id="cb30-10"><a aria-hidden="true" href="#cb30-10" tabindex="-1"></a>ZEROS.append([[<span class="dv">1</span>, <span class="dv">1</span>], [<span class="dv">0</span>, <span class="dv">1</span>]])  </span>
<span id="cb30-11"><a aria-hidden="true" href="#cb30-11" tabindex="-1"></a>ZEROS.append([[<span class="dv">0</span>, <span class="dv">1</span>], [<span class="dv">1</span>, <span class="dv">1</span>]])  </span>
<span id="cb30-12"><a aria-hidden="true" href="#cb30-12" tabindex="-1"></a>ZEROS.append([[<span class="dv">1</span>, <span class="dv">0</span>], [<span class="dv">1</span>, <span class="dv">1</span>]])  </span>
<span id="cb30-13"><a aria-hidden="true" href="#cb30-13" tabindex="-1"></a>ZEROS.append([[<span class="dv">1</span>, <span class="dv">1</span>], [<span class="dv">1</span>, <span class="dv">1</span>]])</span>
<span id="cb30-14"><a aria-hidden="true" href="#cb30-14" tabindex="-1"></a></span>
<span id="cb30-15"><a aria-hidden="true" href="#cb30-15" tabindex="-1"></a>ONES <span class="op">=</span> []  </span>
<span id="cb30-16"><a aria-hidden="true" href="#cb30-16" tabindex="-1"></a>ONES.append([[<span class="dv">0</span>, <span class="dv">0</span>], [<span class="dv">0</span>, <span class="dv">1</span>]])  </span>
<span id="cb30-17"><a aria-hidden="true" href="#cb30-17" tabindex="-1"></a>ONES.append([[<span class="dv">0</span>, <span class="dv">0</span>], [<span class="dv">1</span>, <span class="dv">0</span>]])  </span>
<span id="cb30-18"><a aria-hidden="true" href="#cb30-18" tabindex="-1"></a>ONES.append([[<span class="dv">1</span>, <span class="dv">0</span>], [<span class="dv">0</span>, <span class="dv">0</span>]])  </span>
<span id="cb30-19"><a aria-hidden="true" href="#cb30-19" tabindex="-1"></a>ONES.append([[<span class="dv">0</span>, <span class="dv">1</span>], [<span class="dv">0</span>, <span class="dv">0</span>]])</span>
<span id="cb30-20"><a aria-hidden="true" href="#cb30-20" tabindex="-1"></a></span>
<span id="cb30-21"><a aria-hidden="true" href="#cb30-21" tabindex="-1"></a><span class="kw">def</span> puzzle_match_x(a, b):  </span>
<span id="cb30-22"><a aria-hidden="true" href="#cb30-22" tabindex="-1"></a>    <span class="cf">return</span> a[<span class="dv">0</span>][<span class="dv">1</span>] <span class="op">==</span> b[<span class="dv">0</span>][<span class="dv">0</span>] <span class="kw">and</span> a[<span class="dv">1</span>][<span class="dv">1</span>] <span class="op">==</span> b[<span class="dv">1</span>][<span class="dv">0</span>]  </span>
<span id="cb30-23"><a aria-hidden="true" href="#cb30-23" tabindex="-1"></a>     </span>
<span id="cb30-24"><a aria-hidden="true" href="#cb30-24" tabindex="-1"></a><span class="kw">def</span> puzzle_match_y(a, b):  </span>
<span id="cb30-25"><a aria-hidden="true" href="#cb30-25" tabindex="-1"></a>    <span class="cf">return</span> a[<span class="op">-</span><span class="dv">1</span>][<span class="dv">0</span>] <span class="op">==</span> b[<span class="dv">0</span>][<span class="dv">0</span>] <span class="kw">and</span> a[<span class="op">-</span><span class="dv">1</span>][<span class="dv">1</span>] <span class="op">==</span> b[<span class="dv">0</span>][<span class="dv">1</span>]</span>
<span id="cb30-26"><a aria-hidden="true" href="#cb30-26" tabindex="-1"></a></span>
<span id="cb30-27"><a aria-hidden="true" href="#cb30-27" tabindex="-1"></a><span class="co"># Part 1: column construction:  </span></span>
<span id="cb30-28"><a aria-hidden="true" href="#cb30-28" tabindex="-1"></a><span class="co"># returns array of n solutions, n x (m x 2) where m is height of col  </span></span>
<span id="cb30-29"><a aria-hidden="true" href="#cb30-29" tabindex="-1"></a><span class="co"># each is a solution for a mx2 matrix sharing top left corner as the col  </span></span>
<span id="cb30-30"><a aria-hidden="true" href="#cb30-30" tabindex="-1"></a><span class="co"># that would result in this col state</span></span>
<span id="cb30-31"><a aria-hidden="true" href="#cb30-31" tabindex="-1"></a></span>
<span id="cb30-32"><a aria-hidden="true" href="#cb30-32" tabindex="-1"></a><span class="co"># </span><span class="al">TODO</span><span class="co">: results are duplicated  </span></span>
<span id="cb30-33"><a aria-hidden="true" href="#cb30-33" tabindex="-1"></a><span class="kw">def</span> construct_col(col, idx <span class="op">=</span> <span class="dv">0</span>, sofar <span class="op">=</span> <span class="va">None</span>): <span class="co"># col is vector of [1, 0, ...]  </span></span>
<span id="cb30-34"><a aria-hidden="true" href="#cb30-34" tabindex="-1"></a>    <span class="cf">if</span> <span class="kw">not</span> <span class="bu">len</span>(col) <span class="kw">or</span> idx <span class="op">==</span> <span class="bu">len</span>(col): <span class="cf">return</span> []</span>
<span id="cb30-35"><a aria-hidden="true" href="#cb30-35" tabindex="-1"></a></span>
<span id="cb30-36"><a aria-hidden="true" href="#cb30-36" tabindex="-1"></a>    possibles <span class="op">=</span> ONES <span class="cf">if</span> col[idx] <span class="cf">else</span> ZEROS  </span>
<span id="cb30-37"><a aria-hidden="true" href="#cb30-37" tabindex="-1"></a>    newsofar <span class="op">=</span> []</span>
<span id="cb30-38"><a aria-hidden="true" href="#cb30-38" tabindex="-1"></a></span>
<span id="cb30-39"><a aria-hidden="true" href="#cb30-39" tabindex="-1"></a>    <span class="cf">for</span> possible <span class="kw">in</span> possibles:  </span>
<span id="cb30-40"><a aria-hidden="true" href="#cb30-40" tabindex="-1"></a>        <span class="cf">if</span> idx <span class="op">==</span> <span class="dv">0</span>:  </span>
<span id="cb30-41"><a aria-hidden="true" href="#cb30-41" tabindex="-1"></a>            newsofar.append(possible)  </span>
<span id="cb30-42"><a aria-hidden="true" href="#cb30-42" tabindex="-1"></a>        <span class="cf">else</span>:  </span>
<span id="cb30-43"><a aria-hidden="true" href="#cb30-43" tabindex="-1"></a>            <span class="cf">for</span> sofa <span class="kw">in</span> sofar:  </span>
<span id="cb30-44"><a aria-hidden="true" href="#cb30-44" tabindex="-1"></a>                <span class="cf">if</span> puzzle_match_y(sofa, possible):  </span>
<span id="cb30-45"><a aria-hidden="true" href="#cb30-45" tabindex="-1"></a>                    newsofar.append(sofa <span class="op">+</span> [[possible[<span class="dv">1</span>][<span class="dv">0</span>], possible[<span class="dv">1</span>][<span class="dv">1</span>]]])  </span>
<span id="cb30-46"><a aria-hidden="true" href="#cb30-46" tabindex="-1"></a>    <span class="cf">if</span> idx <span class="op">==</span> <span class="bu">len</span>(col) <span class="op">-</span> <span class="dv">1</span>:  </span>
<span id="cb30-47"><a aria-hidden="true" href="#cb30-47" tabindex="-1"></a>        <span class="cf">return</span> newsofar</span>
<span id="cb30-48"><a aria-hidden="true" href="#cb30-48" tabindex="-1"></a></span>
<span id="cb30-49"><a aria-hidden="true" href="#cb30-49" tabindex="-1"></a>    <span class="cf">return</span> construct_col(col, idx <span class="op">+</span> <span class="dv">1</span>, newsofar)</span>
<span id="cb30-50"><a aria-hidden="true" href="#cb30-50" tabindex="-1"></a></span>
<span id="cb30-51"><a aria-hidden="true" href="#cb30-51" tabindex="-1"></a><span class="co"># For a col, generate a set of matching left right pairs  </span></span>
<span id="cb30-52"><a aria-hidden="true" href="#cb30-52" tabindex="-1"></a><span class="co"># basically take each construct_col result and put it in a map  </span></span>
<span id="cb30-53"><a aria-hidden="true" href="#cb30-53" tabindex="-1"></a><span class="co"># of right_1_width_col: -&gt; [ possible left 1 width cols ]  </span></span>
<span id="cb30-54"><a aria-hidden="true" href="#cb30-54" tabindex="-1"></a><span class="kw">def</span> construct_col_signature(col):  </span>
<span id="cb30-55"><a aria-hidden="true" href="#cb30-55" tabindex="-1"></a>    possibles <span class="op">=</span> construct_col(col)  </span>
<span id="cb30-56"><a aria-hidden="true" href="#cb30-56" tabindex="-1"></a>    right_to_left_map <span class="op">=</span> {}  </span>
<span id="cb30-57"><a aria-hidden="true" href="#cb30-57" tabindex="-1"></a>    left_cols <span class="op">=</span> []</span>
<span id="cb30-58"><a aria-hidden="true" href="#cb30-58" tabindex="-1"></a></span>
<span id="cb30-59"><a aria-hidden="true" href="#cb30-59" tabindex="-1"></a>    <span class="cf">for</span> possible <span class="kw">in</span> possibles:  </span>
<span id="cb30-60"><a aria-hidden="true" href="#cb30-60" tabindex="-1"></a>        left <span class="op">=</span> <span class="bu">int</span>(<span class="st">""</span>.join([<span class="bu">str</span>(row[<span class="dv">0</span>]) <span class="cf">for</span> row <span class="kw">in</span> possible]))  </span>
<span id="cb30-61"><a aria-hidden="true" href="#cb30-61" tabindex="-1"></a>        right <span class="op">=</span> <span class="bu">int</span>(<span class="st">""</span>.join([<span class="bu">str</span>(row[<span class="dv">1</span>]) <span class="cf">for</span> row <span class="kw">in</span> possible]))  </span>
<span id="cb30-62"><a aria-hidden="true" href="#cb30-62" tabindex="-1"></a>        <span class="cf">if</span> left <span class="kw">not</span> <span class="kw">in</span> right_to_left_map.get(right, []):  </span>
<span id="cb30-63"><a aria-hidden="true" href="#cb30-63" tabindex="-1"></a>            right_to_left_map[right] <span class="op">=</span> right_to_left_map.get(right, []) <span class="op">+</span> [left]  </span>
<span id="cb30-64"><a aria-hidden="true" href="#cb30-64" tabindex="-1"></a>        left_cols.append(left)</span>
<span id="cb30-65"><a aria-hidden="true" href="#cb30-65" tabindex="-1"></a></span>
<span id="cb30-66"><a aria-hidden="true" href="#cb30-66" tabindex="-1"></a>    <span class="cf">return</span> [left_cols, right_to_left_map]</span>
<span id="cb30-67"><a aria-hidden="true" href="#cb30-67" tabindex="-1"></a></span>
<span id="cb30-68"><a aria-hidden="true" href="#cb30-68" tabindex="-1"></a><span class="kw">def</span> solution(g):  </span>
<span id="cb30-69"><a aria-hidden="true" href="#cb30-69" tabindex="-1"></a>    <span class="co"># Precompute column signatures  </span></span>
<span id="cb30-70"><a aria-hidden="true" href="#cb30-70" tabindex="-1"></a>    W, H <span class="op">=</span> <span class="bu">len</span>(g[<span class="dv">0</span>]), <span class="bu">len</span>(g)  </span>
<span id="cb30-71"><a aria-hidden="true" href="#cb30-71" tabindex="-1"></a>    col_sigs <span class="op">=</span> [{} <span class="cf">for</span> _ <span class="kw">in</span> <span class="bu">xrange</span>(W)]  </span>
<span id="cb30-72"><a aria-hidden="true" href="#cb30-72" tabindex="-1"></a>    <span class="cf">for</span> idx <span class="kw">in</span> <span class="bu">xrange</span>(W):  </span>
<span id="cb30-73"><a aria-hidden="true" href="#cb30-73" tabindex="-1"></a>        col_sigs[idx] <span class="op">=</span> construct_col_signature([ <span class="bu">int</span>(g[y][idx]) <span class="cf">for</span> y <span class="kw">in</span> <span class="bu">xrange</span>(H) ])</span>
<span id="cb30-74"><a aria-hidden="true" href="#cb30-74" tabindex="-1"></a></span>
<span id="cb30-75"><a aria-hidden="true" href="#cb30-75" tabindex="-1"></a>    <span class="co"># Start from left dp style, computing number of possible arrangements with  </span></span>
<span id="cb30-76"><a aria-hidden="true" href="#cb30-76" tabindex="-1"></a>    <span class="co"># each column signature  </span></span>
<span id="cb30-77"><a aria-hidden="true" href="#cb30-77" tabindex="-1"></a>    dp <span class="op">=</span> [{} <span class="cf">for</span> _ <span class="kw">in</span> <span class="bu">xrange</span>(W)]  </span>
<span id="cb30-78"><a aria-hidden="true" href="#cb30-78" tabindex="-1"></a>    <span class="cf">for</span> key <span class="kw">in</span> col_sigs[<span class="dv">0</span>][<span class="dv">1</span>]: <span class="co"># 1st right to left map  </span></span>
<span id="cb30-79"><a aria-hidden="true" href="#cb30-79" tabindex="-1"></a>        dp[<span class="dv">0</span>][key] <span class="op">=</span> <span class="bu">len</span>(col_sigs[<span class="dv">0</span>][<span class="dv">1</span>][key])</span>
<span id="cb30-80"><a aria-hidden="true" href="#cb30-80" tabindex="-1"></a></span>
<span id="cb30-81"><a aria-hidden="true" href="#cb30-81" tabindex="-1"></a>    <span class="cf">for</span> idx <span class="kw">in</span> <span class="bu">xrange</span>(<span class="dv">1</span>, W):  </span>
<span id="cb30-82"><a aria-hidden="true" href="#cb30-82" tabindex="-1"></a>        _, right_to_left_map <span class="op">=</span> col_sigs[idx]  </span>
<span id="cb30-83"><a aria-hidden="true" href="#cb30-83" tabindex="-1"></a>        _, prev_right_to_left_map <span class="op">=</span> col_sigs[idx <span class="op">-</span> <span class="dv">1</span>]</span>
<span id="cb30-84"><a aria-hidden="true" href="#cb30-84" tabindex="-1"></a></span>
<span id="cb30-85"><a aria-hidden="true" href="#cb30-85" tabindex="-1"></a>        <span class="cf">for</span> right_col <span class="kw">in</span> right_to_left_map.keys():  </span>
<span id="cb30-86"><a aria-hidden="true" href="#cb30-86" tabindex="-1"></a>            count <span class="op">=</span> <span class="dv">0</span></span>
<span id="cb30-87"><a aria-hidden="true" href="#cb30-87" tabindex="-1"></a></span>
<span id="cb30-88"><a aria-hidden="true" href="#cb30-88" tabindex="-1"></a>            <span class="co"># Compute number of possible paths from this left to prev right  </span></span>
<span id="cb30-89"><a aria-hidden="true" href="#cb30-89" tabindex="-1"></a>            <span class="cf">for</span> left_col <span class="kw">in</span> right_to_left_map[right_col]:  </span>
<span id="cb30-90"><a aria-hidden="true" href="#cb30-90" tabindex="-1"></a>                <span class="cf">if</span> left_col <span class="kw">in</span> prev_right_to_left_map: <span class="co"># possible  </span></span>
<span id="cb30-91"><a aria-hidden="true" href="#cb30-91" tabindex="-1"></a>                    count <span class="op">+=</span> dp[idx <span class="op">-</span> <span class="dv">1</span>][left_col] <span class="co"># prev's right col = this left col  </span></span>
<span id="cb30-92"><a aria-hidden="true" href="#cb30-92" tabindex="-1"></a>            dp[idx][right_col] <span class="op">=</span> count</span>
<span id="cb30-93"><a aria-hidden="true" href="#cb30-93" tabindex="-1"></a></span>
<span id="cb30-94"><a aria-hidden="true" href="#cb30-94" tabindex="-1"></a>    result <span class="op">=</span> <span class="bu">sum</span>(dp[<span class="op">-</span><span class="dv">1</span>].values())  </span>
<span id="cb30-95"><a aria-hidden="true" href="#cb30-95" tabindex="-1"></a>    <span class="cf">return</span> result</span></code></pre></div>
<h2 id="complete">Complete!</h2>
<p>With one last roar of the escape pod’s engines, you and your bunny companions jump to lightspeed. Congratulations! You’ve destroyed the LAMBCHOP, relieved the bunnies, gotten Commander Lambda off your tail, and saved the galaxy. Time for a little rest and relaxation back on Bunny Planet. Pat yourself on the back – you’ve earned it!</p>
<div class="callout callout--success" role="note">
<div class="callout__title">
Success
</div>
<div class="callout__body">
<p>Submission: SUCCESSFUL. Completed in: 1 day, 1 hr, 22 mins, 26 secs..</p>
</div>
</div>
<blockquote>
<p>(Me pasting my results into a google doc fucked up the ascii art)</p>
</blockquote>
<pre><code>/@ /@ /@ @\\~/@ @@ @\\~/@ @@ @\\~/@ @@ @\\~\\~/ % @$%@ @\\~\\~/ % @$%@ @\\~\\~/ % @$%@ @\\~(((((% %/////@ @\\~(((((% %/////@ @\\~(((((% %/////@ @((/////@\\~//\\~\\~@ @((/////@\\~//\\~\\~@ @((/////@\\~//\\~\\~@ @(/// @//////@ @(/// @//////@ @(/// @//////@ @//% @\\~\\~\\~/\\~@ @//% @\\~\\~\\~/\\~@ @//% @\\~\\~\\~/\\~@ /@$$$ @///\\~\\~/@ /@$$$ @///\\~\\~/@ /@$$$ @///\\~\\~/@ @ ////@@ @ ////@@ @ ////@@ @$ //@@@((/\\~ @ @$ //@@@((/\\~ @ @$ //@@@((/\\~ @ @$ //@ @ ((///@ @$ //@ @ ((///@ @$ //@ @ ((///@ @$ (@@@ ((((//%%@ @$ (@@@ ((((//%%@ @$ (@@@ ((((//%%@ @ ((// @ ((// @ ((// @ \\~ ((((((((( /%//////@@ //@ @ \\~ ((((((((( /%//////@@ //@ @ \\~ ((((((((( /%//////@@ //@ @\\~ % \\~\\~\\~\\~\\~\\~\\~\\~/ /@$ @\\~ % \\~\\~\\~\\~\\~\\~\\~\\~/ /@$ @\\~ % \\~\\~\\~\\~\\~\\~\\~\\~/ /@$ @@/$ \\~\\~\\~\\~\\~////////$ @@/$ \\~\\~\\~\\~\\~////////$ @@/$ \\~\\~\\~\\~\\~////////$ //@@@%%/\\~\\~ \\~\\~\\~\\~\\~\\~\\~\\~\\~\\~///@ //@@@%%/\\~\\~ \\~\\~\\~\\~\\~\\~\\~\\~\\~\\~///@ //@@@%%/\\~\\~ \\~\\~\\~\\~\\~\\~\\~\\~\\~\\~///@ \\~\\~\\~ \\~\\~\\~\\~\\~\\~\\~//////@$@@ \\~\\~\\~ \\~\\~\\~\\~\\~\\~\\~//////@$@@ \\~\\~\\~ \\~\\~\\~\\~\\~\\~\\~//////@$@@ $$$ \\~\\~\\~\\~((((///////@ $$$ \\~\\~\\~\\~((((///////@ $$$ \\~\\~\\~\\~((((///////@ $\\~\\~\\~\\~ %%% / \\~\\~\\~\\~(////////(($@ $\\~\\~\\~\\~ %%% / \\~\\~\\~\\~(////////(($@ $\\~\\~\\~\\~ %%% / \\~\\~\\~\\~(////////(($@ @$$\\~\\~ @ $$/ \\~\\~\\~\\~((((((%%%@ @$$\\~\\~ @ $$/ \\~\\~\\~\\~((((((%%%@ @$$\\~\\~ @ $$/ \\~\\~\\~\\~((((((%%%@ \\\\\\\\@@@@ (((((((%%%%%@ \\\\\\\\@@@@ (((((((%%%%%@ \\\\\\\\@@@@ (((((((%%%%%@ $$$$$$$$$@ $$$$$$$$$@ $$$$$$$$$@ $$$%%%%%%@ $$$%%%%%%@ $$$%%%%%%@ $$%%%%%%%%@ $$%%%%%%%%@ $$%%%%%%%%@ @ /// $$%%%%%%@ @ /// $$%%%%%%@ @ /// $$%%%%%%@ @//// @@@@@ @//// @@@@@ @//// @@@@@ @////@@@@@@@@@ @////@@@@@@@@@ @////@@@@@@@@@

&lt;encrypted&gt;b'OUgEBgYRDB0SU09IYkgQAQATHUlNVEgRLQMbFgQVHAtGVFVSZQoEBwAXBAsFU0NSZQoRFQoAHR1G\\\\nVFVSZQYZEBcXDQcDGApVbk9QEgYaAAsXEQIXLBtQU19SThsPGAARKQoTVElSThwAFg0bNhxQU19S\\\\nTh0AEgpVbk9QFQodTk5bVEgFKwFWVBg='&lt;/encrypted&gt;

For your eyes only!

Use the status command to repeat this message</code></pre>
<p><img decoding="async" loading="lazy" src="data:image/png;base64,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"/></p>
<p>To decrypt the secret message, use your username as the key:</p>
<div class="sourceCode" id="cb32"><pre class="sourceCode py"><code class="sourceCode python"><span id="cb32-1"><a aria-hidden="true" href="#cb32-1" tabindex="-1"></a><span class="im">import</span> base64</span>
<span id="cb32-2"><a aria-hidden="true" href="#cb32-2" tabindex="-1"></a></span>
<span id="cb32-3"><a aria-hidden="true" href="#cb32-3" tabindex="-1"></a>MESSAGE <span class="op">=</span> <span class="st">"OUgEBgYRDB0SU09IYkgQAQATHUlNVEgRLQMbFgQVHAtGVFVSZQoEBwAXBAsFU0NSZQoRFQoAHR1G</span><span class="ch">\\\\</span><span class="st">nVFVSZQYZEBcXDQcDGApVbk9QEgYaAAsXEQIXLBtQU19SThsPGAARKQoTVElSThwAFg0bNhxQU19S</span><span class="ch">\\\\</span><span class="st">nTh0AEgpVbk9QFQodTk5bVEgFKwFWVBg="</span></span>
<span id="cb32-4"><a aria-hidden="true" href="#cb32-4" tabindex="-1"></a>KEY <span class="op">=</span> <span class="st">'Bowserinator'</span></span>
<span id="cb32-5"><a aria-hidden="true" href="#cb32-5" tabindex="-1"></a></span>
<span id="cb32-6"><a aria-hidden="true" href="#cb32-6" tabindex="-1"></a>result <span class="op">=</span> []  </span>
<span id="cb32-7"><a aria-hidden="true" href="#cb32-7" tabindex="-1"></a><span class="cf">for</span> i, c <span class="kw">in</span> <span class="bu">enumerate</span>(base64.b64decode(MESSAGE)):  </span>
<span id="cb32-8"><a aria-hidden="true" href="#cb32-8" tabindex="-1"></a>    result.append(<span class="bu">chr</span>(c <span class="op">^</span> <span class="bu">ord</span>(KEY[i <span class="op">%</span> <span class="bu">len</span>(KEY)])))</span>
<span id="cb32-9"><a aria-hidden="true" href="#cb32-9" tabindex="-1"></a></span>
<span id="cb32-10"><a aria-hidden="true" href="#cb32-10" tabindex="-1"></a><span class="bu">print</span>(<span class="st">''</span>.join(result))</span>
<span id="cb32-11"><a aria-hidden="true" href="#cb32-11" tabindex="-1"></a></span>
<span id="cb32-12"><a aria-hidden="true" href="#cb32-12" tabindex="-1"></a><span class="co"># Result: {'success' : 'great', 'colleague' : 'esteemed', 'efforts' : 'incredible', 'achievement' : 'unlocked', 'rabbits' : 'safe', 'foo' : 'win!'}</span></span></code></pre></div>
<h2 id="alt-level-4">Alt level 4</h2>
<p>I think a friend was also doing foobar and sent me another one of their level 4 problems. I don’t think I bothered solving this one. I imagine the solution is creating mirror “copy” rooms within your shot radius around you, drawing a ray to all the mirrored targets, then counting which shots would not also pierce through your mirror selves.</p>
<h4 id="bringing-a-gun-to-a-trainer-fight">Bringing a Gun to a Trainer Fight</h4>
<p>Uh-oh – you’ve been cornered by one of Commander Lambdas elite bunny trainers! Fortunately, you grabbed a beam weapon from an abandoned storeroom while you were running through the station, so you have a chance to fight your way out. But the beam weapon is potentially dangerous to you as well as to the bunny trainers: its beams reflect off walls, meaning you’ll have to be very careful where you shoot to avoid bouncing a shot toward yourself! Luckily, the beams can only travel a certain maximum distance before becoming too weak to cause damage. You also know that if a beam hits a corner, it will bounce back in exactly the same direction. And of course, if the beam hits either you or the bunny trainer, it will stop immediately (albeit painfully). Write a function solution(dimensions, your_position, trainer_position, distance) that gives an array of 2 integers of the width and height of the room, an array of 2 integers of your x and y coordinates in the room, an array of 2 integers of the trainer’s x and y coordinates in the room, and returns an integer of the number of distinct directions that you can fire to hit the elite trainer, given the maximum distance that the beam can travel.</p>
<p>The room has integer dimensions <code>[1 &lt; x_dim &lt;= 1250, 1 &lt; y_dim &lt;= 1250]</code>. You and the elite trainer are both positioned on the integer lattice at different distinct positions (x, y) inside the room such that <code>[0 &lt; x &lt; x_dim, 0 &lt; y &lt; y_dim]</code>. Finally, the maximum distance that the beam can travel before becoming harmless will be given as an integer <code>1 &lt; distance &lt;= 10000</code>. For example, if you and the elite trainer were positioned in a room with dimensions <code>[3, 2]</code>, your_position <code>[1, 1]</code>, trainer_position <code>[2, 1]</code>, and a maximum shot distance of 4, you could shoot in seven different directions to hit the elite trainer (given as vector bearings from your location): <code>[1, 0], [1, 2], [1, -2], [3, 2], [3, -2], [-3, 2],</code> and <code>[-3, -2]</code>. As specific examples, the shot at bearing [1, 0] is the straight line horizontal shot of distance 1, the shot at bearing <code>[-3, -2]</code> bounces off the left wall and then the bottom wall before hitting the elite trainer with a total shot distance of <code>sqrt(13)</code>, and the shot at bearing <code>[1, 2]</code> bounces off just the top wall before hitting the elite trainer with a total shot distance of <code>sqrt(5)</code>.</p>
<pre><code>-- Java cases -- 
Input: Solution.solution([3,2], [1,1], [2,1], 4)
Output: 7

Input: Solution.solution([300,275], [150,150], [185,100], 500) 
Output: 9 

-- Python cases --
Input: solution.solution([300,275], [150,150], [185,100], 500)
Output: 9 Input: solution.solution([3,2], [1,1], [2,1], 4)
Output: 7</code></pre>
<h2 id="bonus-level-5">Bonus Level 5</h2>
<div class="callout callout--note" role="note">
<div class="callout__title">
NOTE:
</div>
<div class="callout__body">
<p>I’m too stupid for this. Secret bonus level after you completed it and come back later.</p>
</div>
</div>
<h4 id="disorderly-escape">Disorderly Escape</h4>
<p>Oh no! You’ve managed to free the bunny workers and escape Commander Lambdas exploding space station, but Lambda’s team of elite starfighters has flanked your ship. If you dont jump to hyperspace, and fast, youll be shot out of the sky!</p>
<p>Problem is, to avoid detection by galactic law enforcement, Commander Lambda planted the space station in the middle of a quasar quantum flux field. In order to make the jump to hyperspace, you need to know the configuration of celestial bodies in the quadrant you plan to jump through. In order to do <em>that</em>, you need to figure out how many configurations each quadrant could possibly have, so that you can pick the optimal quadrant through which youll make your jump.</p>
<p>There’s something important to note about quasar quantum flux fields’ configurations: when drawn on a star grid, configurations are considered equivalent by grouping rather than by order. That is, for a given set of configurations, if you exchange the position of any two columns or any two rows some number of times, youll find that all of those configurations are equivalent in that way – in grouping, rather than order.</p>
<p>Write a function solution(w, h, s) that takes 3 integers and returns the number of unique, non-equivalent configurations that can be found on a star grid w blocks wide and h blocks tall where each celestial body has s possible states. Equivalency is defined as above: any two star grids with each celestial body in the same state where the actual order of the rows and columns do not matter (and can thus be freely swapped around). Star grid standardization means that the width and height of the grid will always be between 1 and 12, inclusive. And while there are a variety of celestial bodies in each grid, the number of states of those bodies is between 2 and 20, inclusive. The solution can be over 20 digits long, so return it as a decimal string. The intermediate values can also be large, so you will likely need to use at least 64-bit integers.</p>
<p>For example, consider w=2, h=2, s=2. We have a 2x2 grid where each celestial body is either in state 0 (for instance, silent) or state 1 (for instance, noisy). We can examine which grids are equivalent by swapping rows and columns.</p>
<pre><code>00  
00</code></pre>
<p>In the above configuration, all celestial bodies are “silent” - that is, they have a state of 0 - so any swap of row or column would keep it in the same state.</p>
<pre><code>00 00 01 10  
01 10 00 00</code></pre>
<p>1 celestial body is emitting noise - that is, has a state of 1 - so swapping rows and columns can put it in any of the 4 positions. All four of the above configurations are equivalent.</p>
<pre><code>00 11  
11 00</code></pre>
<p>2 celestial bodies are emitting noise side-by-side. Swapping columns leaves them unchanged, and swapping rows simply moves them between the top and bottom. In both, the <em>groupings</em> are the same: one row with two bodies in state 0, one row with two bodies in state 1, and two columns with one of each state.</p>
<pre><code>01 10  
01 10</code></pre>
<p>2 noisy celestial bodies adjacent vertically. This is symmetric to the side-by-side case, but it is different because there’s no way to transpose the grid.</p>
<pre><code>01 10  
10 01</code></pre>
<p>2 noisy celestial bodies diagonally. Both have 2 rows and 2 columns that have one of each state, so they are equivalent to each other.</p>
<pre><code>01 10 11 11  
11 11 01 10</code></pre>
<p>3 noisy celestial bodies, similar to the case where only one of four is noisy.</p>
<pre><code>11  
11</code></pre>
<p>4 noisy celestial bodies.</p>
<p>There are 7 distinct, non-equivalent grids in total, so solution(2, 2, 2) would return 7.</p>
<h3 id="test-cases-3">Test cases</h3>
<p>Your code should pass the following test cases.<br/>
Note that it may also be run against hidden test cases not shown here.</p>
<pre><code>-- Java cases --  
Input:  
Solution.solution(2, 2, 2)  
Output:  
    7

Input:  
Solution.solution(2, 3, 4)  
Output:  
    430

-- Python cases --  
Input:  
solution.solution(2, 3, 4)  
Output:  
    430

Input:  
solution.solution(2, 2, 2)  
Output:  
    7\\\`</code></pre>`,t="google-foobar-solutions",r=!1,i="Commander Lambda’s minions are upset! They’re given the worst jobs on the whole space station, and some of them are starting to complain that even those worst jobs are being allocated unfairly. If…",p=["programming","leetcode","job"],c="Google Foobar Solutions",l=!0,d='<aside aria-labelledby="toc-title" class="toc"><h2 class="toc__title" id="toc-title">Table of Contents</h2><nav aria-label="Table of Contents" class="toc__nav"><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#level-1">Level 1</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#problem-statement">Problem Statement</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#minion-work-assignments">Minion Work Assignments</a></li><li class="toc__item"><a class="toc__link" href="#languages">Languages</a></li><li class="toc__item"><a class="toc__link" href="#test-cases">Test cases</a></li></ul></li><li class="toc__item"><a class="toc__link" href="#my-solution">My Solution:</a></li></ul></li><li class="toc__item"><a class="toc__link" href="#level-2a">Level 2a</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#bunny-worker-locations">Bunny Worker Locations</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#my-solution-1">My Solution:</a></li></ul></li></ul></li><li class="toc__item"><a class="toc__link" href="#level-2b">Level 2b</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#hey-i-already-did-that">Hey, I Already Did That!</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#my-solution-2">My Solution:</a></li></ul></li></ul></li><li class="toc__item"><a class="toc__link" href="#level-3a">Level 3a</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#my-solution-3">My Solution:</a></li></ul></li><li class="toc__item"><a class="toc__link" href="#level-3b">Level 3b</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#prepare-the-bunnies-escape">Prepare the Bunnies’ Escape</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#my-solution-4">My Solution:</a></li></ul></li></ul></li><li class="toc__item"><a class="toc__link" href="#level-3c">Level 3c</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#bomb-baby">Bomb, Baby!</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#my-solution-5">My Solution:</a></li></ul></li></ul></li><li class="toc__item"><a class="toc__link" href="#level-4a">Level 4a</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#running-with-bunnies">Running with Bunnies</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#my-solution-6">My Solution:</a></li></ul></li></ul></li><li class="toc__item"><a class="toc__link" href="#level-4b">Level 4b</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#free-the-bunny-workers">Free the Bunny Workers</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#test-cases-1">Test Cases</a></li><li class="toc__item"><a class="toc__link" href="#my-solution-7">My Solution:</a></li></ul></li></ul></li><li class="toc__item"><a class="toc__link" href="#level-5">Level 5</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#expanding-nebula">Expanding Nebula</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#test-cases-2">Test cases</a></li><li class="toc__item"><a class="toc__link" href="#my-solution-8">My Solution:</a></li></ul></li></ul></li><li class="toc__item"><a class="toc__link" href="#complete">Complete!</a></li><li class="toc__item"><a class="toc__link" href="#alt-level-4">Alt level 4</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#bringing-a-gun-to-a-trainer-fight">Bringing a Gun to a Trainer Fight</a></li></ul></li><li class="toc__item"><a class="toc__link" href="#bonus-level-5">Bonus Level 5</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#disorderly-escape">Disorderly Escape</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#test-cases-3">Test cases</a></li></ul></li></ul></li></ul></nav></aside>',u=null,b=8030,h={attachments:a,author:s,date:n,draft:!1,html:e,slug:t,story:!1,summary:i,tags:p,title:c,toc:!0,toc_html:d,updated:null,words:8030};export{a as attachments,s as author,n as date,h as default,o as draft,e as html,t as slug,r as story,i as summary,p as tags,c as title,l as toc,d as toc_html,u as updated,b as words};
