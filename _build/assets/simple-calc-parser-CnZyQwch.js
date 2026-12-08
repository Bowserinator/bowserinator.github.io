const e=[],a="Bowserinator",n="2023-12-17",p=!1,s=`<p>So our glorious potato admin, jacob1, of the starcatcher MC server runs an IRC bridge. On IRC is a bot called jacobot that has a calculator command, which is very useful for doing math while in Minecraft.</p>
<p>Unfortunately, his calc command was lacking quality of life features such as vector math, constants, and a decent portion of basic mathematical functions. I proposed several additions to his calc parser:</p>
<ul>
<li><strong>Constants</strong>: like e, pi, etc… You should be able to write a number followed by a constant, like <code>3pi</code></li>
<li>Hex numbers, scientific numbers, binary numbers: ie <code>0b101</code>, <code>0xFF</code>, or <code>1.2e-5</code></li>
<li>Vector math: ie <code>[1,2] / 2 = [0.5, 1]</code>. This would be useful for calculating distances, nether-overworld conversion, etc…</li>
<li>More functions, including distance functions, angle functions, min/max, random, etc…</li>
<li>Finally, a better formatter for the output. If you’re computing minecraft item counts, 500 is less meaningful than <code>7s52</code> (7 stacks and 52).</li>
<li>Computes <code>-3^2</code> correctly (gives <code>-9</code> instead of jacob’s <code>9</code>)</li>
</ul>
<p>I ended up rewriting the calc parser from scratch. The full Python code can be found at <a class="uri" href="https://github.com/Bowserinator/simple-calc-parser/blob/master" rel="noopener noreferrer">https://github.com/Bowserinator/simple-calc-parser/blob/master</a>. There are no unary operator tokens, but it should be extremely straightforward to implement given certain functions are essentially unary operators.</p>
<h2 id="steps">Steps:</h2>
<ol type="1">
<li>Split a string into tokens, i.e. numbers, commas, etc…</li>
<li>Convert the tokens with a modified shunting-yard algorithm into RPN</li>
<li>Evaluate the RPN, result of calculation is the last element in the stack</li>
<li>Format the output properly</li>
</ol>
<h3 id="tokenizer">Tokenizer:</h3>
<p>We first remove all spaces, then split the string into distinct tokens. Each token class tries to consume the string to generate a token, in the following order of priority (earlier = higher priority). If a class fails to consume, it moves onto the next class. If all fail to consume, the string is invalid.</p>
<ul>
<li><strong>Comma token:</strong> A comma <code>,</code></li>
<li><strong>Paren Token:</strong> A paren, either <code>(</code> or <code>)</code></li>
<li><strong>Vector token:</strong> A vector bracket, either <code>[</code> or <code>]</code></li>
<li><strong>ConstantOrFunctionToken:</strong> A token that starts with a letter and is followed by either letters, digits, or underscore (<code>[A-Za-z][A-Za-z0-9_]*</code>). Token determines if it’s a constant or function by whether a <code>(</code> follows it (ie: <code>test(</code> is a function, but <code>test +</code> is not).</li>
<li><strong>PlusOrMinusSignToken:</strong> A plus or minus sign that is <em>NOT</em> in front of a number, ie <code>-(1+2)</code>.</li>
<li><strong>BinOpToken:</strong> A binary operation. Takes the longest matching operator in a list of operator symbols (ie <code>2 ** 3</code> would match <code>**</code> as the operator, not <code>*</code>). The binary operator token cannot be
<ul>
<li>The first token in the list (throws error)</li>
<li>The previous token must be in <code>), ], number, constant</code></li>
</ul></li>
<li><strong>AbstractNumberToken:</strong> A number, can be prefixed with either + or - (ie <code>-5</code>). Matches the following:
<ul>
<li>Binary or hexadecimal constants, ie <code>0b10</code> or <code>0xFF</code></li>
<li>An integer, ie <code>123</code></li>
<li>A float, ie <code>1.23</code></li>
<li>A scientific notation float with e, ie <code>1.25e-25</code></li>
<li>Numbers can be made imaginary by appending an <code>i</code> or <code>j</code>, ie <code>5j</code> or <code>-6.5i</code>. The token after the <code>i</code> or <code>j</code> must not be alphanumeric</li>
</ul></li>
</ul>
<p>In addition, we also have dummy start tokens (more on that in the parser section). We also do a simple counting check to ensure parentheses and brackets are matched (i.e. cannot have more right brackets than left brackets at any point in the string).</p>
<p>An example parsing:</p>
<pre><code>sin(2j + [1,-2.2])

ConstantOrFunctionToken(  "sin",  is_function = true)
ParenToken( is_left = true )
    NumberToken( "2j" )
    BinOpToken( "+" )
    VectorToken( is_left = true)
        NumberToken( "1" )
        CommaToken
        NumberToken( "-2.2" )
    VectorToken( is_left = false )
ParenToken( is_left = false )</code></pre>
<p>There is one more thing to note. <code>-3^2 = -9</code> and not <code>9</code> because exponentiation has higher precedence than the minus sign operator. To fix this (a bit hacky I’ll admit), we detect all negative numbers that are followed by an exponentiation operator, remove the negative sign, then insert a <code>PlusMinusToken("-")</code> before the number.</p>
<h3 id="parser">Parser:</h3>
<p>The basic idea is the shunting yard algorithm. We have two stacks: one for operators (<code>op_stack</code>) and one for output (<code>out_stack</code>). Note due to additional complexities for my custom parser, these stacks must have <strong>random access</strong> (ie use an array).</p>
<p>Let’s start by understanding how the shunting yard algorithm works. Suppose we wanted to evaluate <code>(1+2)*3</code>. The idea is we first convert the string to reverse polish notation (RPN), which can easily be evaluated with a stack (more on that later). With RPN we don’t need to worry about parentheses or operator precedence; those are encoded into the structure of the expression.</p>
<blockquote>
<p>Short RPN crash course: operators take the previous n tokens and do the operation on them. For example, subtraction takes two tokens, so <code>3 2 -</code> is <code>3 - 2</code>. If we have multiple operators, ie <code>1 2 3 + +</code>, we first do <code>2 3 +</code> then the outer addition. With brackets to clarify evaluation order (not part of the actual expression): <code>1 [2 3 +] +</code> which is <code>1 + (2 + 3)</code>. If we wanted <code>(1 + 2) + 3</code> instead, we would have written <code>1 2 + 3 +</code>.</p>
</blockquote>
<p>For example, the expressions below require parentheses to be evaluated first, then multiplication, then addition. But when converted to RPN, we don’t have to consider them anymore! (Brackets are added for clarity, not part of output)</p>
<pre><code>1 + 2  * 3   -&gt; 1 [2 3 *] +
(1+2) * 3    -&gt; [1 2 +] 3 *</code></pre>
<hr/>
<h4 id="basics">Basics</h4>
<p>So how do we convert to RPN? The idea is: we just push the numbers onto the out stack first, then put the operators on the out stack after the numbers we want to evaluate them at.</p>
<p>Suppose we wanted to convert <code>1 + 2 - 3</code> into RPN (the answer is <code>1 2 + 3 -</code>).</p>
<p>Our first attempt might be to just push the numbers first and then the operators in reverse order, ie <code>1 2 3 - +</code>, but this is actually the same as <code>1 + (2 - 3)</code> and not <code>(1 + 2) - 3</code>. We get the same answer simply because that’s how subtraction and addition work out, but that isn’t the case for all operators: we want our operators to be <em>left-associative</em>.</p>
<p>The idea is to instead move all the operators with the same or higher precedence to the output stack <em>first</em> so they get grouped with their correct arguments, i.e. we want the <code>+</code> with the 1 and 2, so when we reach the <code>-</code> token we should move the <code>+</code> to the out stack to get <code>1 2 +</code>, then we can add <code>3 -</code> to get <code>1 2 + 3 -</code>.</p>
<p>To group parentheses and do parentheses first, we simply evict all tokens in a parentheses group once we reach the end to the <code>out_stack</code> to guarantee they get computed first.</p>
<p>The (basic) algorithm to do so is (without error checking for invalid expressions):</p>
<div class="sourceCode" id="cb3"><pre class="sourceCode py"><code class="sourceCode python"><span id="cb3-1"><a aria-hidden="true" href="#cb3-1" tabindex="-1"></a>out_stack <span class="op">=</span> []</span>
<span id="cb3-2"><a aria-hidden="true" href="#cb3-2" tabindex="-1"></a>op_stack <span class="op">=</span> []</span>
<span id="cb3-3"><a aria-hidden="true" href="#cb3-3" tabindex="-1"></a></span>
<span id="cb3-4"><a aria-hidden="true" href="#cb3-4" tabindex="-1"></a><span class="cf">for</span> each token:</span>
<span id="cb3-5"><a aria-hidden="true" href="#cb3-5" tabindex="-1"></a>    <span class="cf">if</span> token <span class="kw">is</span> number: <span class="co"># (1)</span></span>
<span id="cb3-6"><a aria-hidden="true" href="#cb3-6" tabindex="-1"></a>        out_stack.push(token)</span>
<span id="cb3-7"><a aria-hidden="true" href="#cb3-7" tabindex="-1"></a>    <span class="cf">elif</span> token <span class="kw">is</span> operator: <span class="co"># (2)</span></span>
<span id="cb3-8"><a aria-hidden="true" href="#cb3-8" tabindex="-1"></a>        <span class="co"># Note: assumes operator is left associative (ie a @ b @ c = (a @ b) @ c</span></span>
<span id="cb3-9"><a aria-hidden="true" href="#cb3-9" tabindex="-1"></a>        <span class="co"># If your operator is NOT left associative make the &gt;= check &gt;</span></span>
<span id="cb3-10"><a aria-hidden="true" href="#cb3-10" tabindex="-1"></a>        <span class="cf">while</span> op_stack.size() <span class="op">&amp;&amp;</span> op_stack.top().precedence <span class="op">&gt;=</span> token.precedence <span class="op">&amp;&amp;</span> op_stack.top() isn’t a left parentheses:</span>
<span id="cb3-11"><a aria-hidden="true" href="#cb3-11" tabindex="-1"></a>            out_stack.push(op_stack.pop())</span>
<span id="cb3-12"><a aria-hidden="true" href="#cb3-12" tabindex="-1"></a>        op_stack.append(token)</span>
<span id="cb3-13"><a aria-hidden="true" href="#cb3-13" tabindex="-1"></a><span class="cf">elif</span> token <span class="kw">is</span> (: <span class="co"># (3)</span></span>
<span id="cb3-14"><a aria-hidden="true" href="#cb3-14" tabindex="-1"></a>        op_stack.push(token)</span>
<span id="cb3-15"><a aria-hidden="true" href="#cb3-15" tabindex="-1"></a><span class="cf">elif</span> token <span class="kw">is</span> right ): <span class="co"># (4)</span></span>
<span id="cb3-16"><a aria-hidden="true" href="#cb3-16" tabindex="-1"></a>    <span class="co"># Push all the ops up until the first left (</span></span>
<span id="cb3-17"><a aria-hidden="true" href="#cb3-17" tabindex="-1"></a>        <span class="cf">while</span> op_stack.top() <span class="op">!=</span> <span class="st">"("</span>:</span>
<span id="cb3-18"><a aria-hidden="true" href="#cb3-18" tabindex="-1"></a>        out_stack.push(op_stack.pop())</span>
<span id="cb3-19"><a aria-hidden="true" href="#cb3-19" tabindex="-1"></a>    op_stack.pop() <span class="co"># Remove the left (</span></span>
<span id="cb3-20"><a aria-hidden="true" href="#cb3-20" tabindex="-1"></a></span>
<span id="cb3-21"><a aria-hidden="true" href="#cb3-21" tabindex="-1"></a><span class="cf">while</span> op_stack.size()</span>
<span id="cb3-22"><a aria-hidden="true" href="#cb3-22" tabindex="-1"></a>    out_stack.push(op_stack.pop())</span></code></pre></div>
<p>This basic algorithm implements operator precedence as well. Explanations:</p>
<ol type="1">
<li><p>Numbers go directly to the out stack</p></li>
<li><p>Operators that are higher precedence should be computed before operators of lower precedence. When we insert an operator, if there are already operators of higher precedence, we evict them to the out stack first (up until the first previous <code>(</code>, since we do not want to re-order operations outside of this parentheses group).</p></li>
<li><p>Left parentheses are never re-ordered, so they go straight to the op stack</p></li>
<li><p>Once we hit a right parentheses, we move all the operators up till the previous matching left parentheses to the out stack.</p></li>
</ol>
<p>Example: suppose we had <code>0 + (2 * 3 + 4 * 5)</code>. Here are the operations at every step:</p>
<pre><code>out_stack       op_stack    token
[0]                 []          0
[0]                 [+]         +

Begin paren group
[0]                 [+,(]       (
[0,2]               [+,(]       2
[0,2]               [+,(,*]     *
[0,2,3]             [+,(]       3

Here the + evicts the higher precedence *, so the output
contains 2 3 * (which is 2 * 3 in RPN)
[0,2,3,*]           [+,(,+]     +
[0,2,3,*,4]         [+,(,+]     4

* is higher priority than + so it doesn't get evicted
[0,2,3,*,4]         [+,(,+,*]   *
[0,2,3,*,4,5]       [+,(,+,*]   5

We hit the right paren, pop from op stack and push
onto out stack (and also remove the left paren)
The entire paren group is now converted to RPN
([2 3 *] [4 5 *] +) = 2 * 3 + 4 * 5
[0,2,3,*,4,5,*,+]   [+]             )

Now we are just left with a +, which we push to the out stack
[0,2,3,*,4,5,*,+,+]

The entire string is now in RPN (with paren added for grouping:)
(0, [(2,3,*), (4,5,*), +], +)

&gt; 0 2 3 * 4 5 * + +  → move to evaluator</code></pre>
<hr/>
<h4 id="implementing-functions">Implementing functions:</h4>
<p>How do we modify the shunting yard algorithm to take functions, ie <code>sin(x)</code>? You can just think of a function as an operator! Ie:</p>
<pre><code>sin(5) → 5 sin
sin(1 + 2) → 1 2 + sin
atan2(1,2) → 1 2 atan2</code></pre>
<p>This is also true of the PlusMinusOp token:</p>
<pre><code>-(1+2) → 1 2 + (neg_sign)</code></pre>
<p>(Where <code>neg_sign</code> means multiply previous argument by <code>-1</code>)</p>
<hr/>
<h4 id="implementing-vectors-and-vararg-functions">Implementing vectors and vararg functions:</h4>
<p>A problem with shunting yard is that functions need to know how many arguments it needs ahead of time. We can’t have a variable number of arguments or there would be ambiguity of what number belongs to what operator. For example, let us have a <code>max(...)</code> function that returns the max of an arbitrary number of arguments:</p>
<pre><code>max(3,1,2) → 3 1 2 max
3 * max(1,2) → 3 1 2 max *</code></pre>
<p>When we reach the <code>max</code> token in the RPN, in the first case we should consume <code>3 1 2</code> but in the second case, we should only consume <code>1 2</code>.</p>
<p>The solution is whenever we reach a left ( or [, we push a dummy <code>START</code> token to the output stack. For example,</p>
<pre><code>3 * max(1,2) → 3 START 1 2 MAX *</code></pre>
<p>Now functions can simply stop consuming args when they reach the <code>START</code> token. The <code>START</code> token itself is a no-op and is also deleted if there is not a function token before the left parentheses (indicating the parentheses group is not part of a function’s arguments). This just made the code simpler in some other parts, but you would need extra logic to ensure the dummy tokens are handled appropriately.</p>
<hr/>
<h4 id="implementing-comma-operator">Implementing Comma Operator</h4>
<p>Since we implement vectors, ie <code>[1,2 * 3,3 + 2]</code>, we also have commas. When you reach a comma, the exact same thing happens as when you reach a right parentheses, except you only go to the previous comma or left paren/bracket.</p>
<p>Example:</p>
<pre><code>[1, 2 * 3, 3 + 2]
         ^ you reached this comma

[1,(2 * 3), 3 + 2]
     ^ everything up to previous comma or (/[ is pushed to out stack</code></pre>
<h4 id="all-together">All together:</h4>
<p>This pseudocode describes the entire algorithm:</p>
<div class="sourceCode" id="cb10"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb10-1"><a aria-hidden="true" href="#cb10-1" tabindex="-1"></a><span class="cf">for</span> each token <span class="kw">in</span> the tokens:</span>
<span id="cb10-2"><a aria-hidden="true" href="#cb10-2" tabindex="-1"></a>    <span class="cf">if</span> token <span class="kw">is</span> number:</span>
<span id="cb10-3"><a aria-hidden="true" href="#cb10-3" tabindex="-1"></a>     out_stack.push(token)</span>
<span id="cb10-4"><a aria-hidden="true" href="#cb10-4" tabindex="-1"></a>     </span>
<span id="cb10-5"><a aria-hidden="true" href="#cb10-5" tabindex="-1"></a>    <span class="co"># Note: assumes all math operators are left-associative, that is</span></span>
<span id="cb10-6"><a aria-hidden="true" href="#cb10-6" tabindex="-1"></a>    <span class="co"># a @ b @ c = (a @ b) @ c</span></span>
<span id="cb10-7"><a aria-hidden="true" href="#cb10-7" tabindex="-1"></a>    <span class="cf">elif</span> token <span class="kw">is</span> either [function, plusminustoken, binary operator]:</span>
<span id="cb10-8"><a aria-hidden="true" href="#cb10-8" tabindex="-1"></a>     <span class="cf">while</span> op_stack.size() <span class="kw">and</span> <span class="op">\\</span></span>
<span id="cb10-9"><a aria-hidden="true" href="#cb10-9" tabindex="-1"></a>             op_stack.top().precedence <span class="op">&gt;</span> token.precedence <span class="kw">and</span> <span class="op">\\</span></span>
<span id="cb10-10"><a aria-hidden="true" href="#cb10-10" tabindex="-1"></a>             op_stack.top() isn’t a left ( <span class="kw">or</span> [:</span>
<span id="cb10-11"><a aria-hidden="true" href="#cb10-11" tabindex="-1"></a>         out_stack.push(op_stack.pop())</span>
<span id="cb10-12"><a aria-hidden="true" href="#cb10-12" tabindex="-1"></a>     out_stack.push(token)</span>
<span id="cb10-13"><a aria-hidden="true" href="#cb10-13" tabindex="-1"></a></span>
<span id="cb10-14"><a aria-hidden="true" href="#cb10-14" tabindex="-1"></a>    <span class="cf">elif</span> token <span class="kw">is</span> comma:</span>
<span id="cb10-15"><a aria-hidden="true" href="#cb10-15" tabindex="-1"></a>        <span class="co"># While top is not left ( or [</span></span>
<span id="cb10-16"><a aria-hidden="true" href="#cb10-16" tabindex="-1"></a>        <span class="cf">while</span> <span class="kw">not</span> op_stack.top() isn<span class="st">'t a left ( or [:</span></span>
<span id="cb10-17"><a aria-hidden="true" href="#cb10-17" tabindex="-1"></a><span class="er">            out_stack.append</span>(op_stack.pop())</span>
<span id="cb10-18"><a aria-hidden="true" href="#cb10-18" tabindex="-1"></a></span>
<span id="cb10-19"><a aria-hidden="true" href="#cb10-19" tabindex="-1"></a>    <span class="cf">elif</span> token <span class="kw">is</span> left [ <span class="kw">or</span> (:</span>
<span id="cb10-20"><a aria-hidden="true" href="#cb10-20" tabindex="-1"></a>        <span class="co"># Note the dummy start token!</span></span>
<span id="cb10-21"><a aria-hidden="true" href="#cb10-21" tabindex="-1"></a>        out_stack.push(StartToken())</span>
<span id="cb10-22"><a aria-hidden="true" href="#cb10-22" tabindex="-1"></a>        op_stack.push(token)</span>
<span id="cb10-23"><a aria-hidden="true" href="#cb10-23" tabindex="-1"></a></span>
<span id="cb10-24"><a aria-hidden="true" href="#cb10-24" tabindex="-1"></a>    <span class="cf">elif</span> token <span class="kw">is</span> right ):</span>
<span id="cb10-25"><a aria-hidden="true" href="#cb10-25" tabindex="-1"></a>        _match_right_close(<span class="st">"("</span>)</span>
<span id="cb10-26"><a aria-hidden="true" href="#cb10-26" tabindex="-1"></a></span>
<span id="cb10-27"><a aria-hidden="true" href="#cb10-27" tabindex="-1"></a>     <span class="co"># Paren completes a function, ie func()</span></span>
<span id="cb10-28"><a aria-hidden="true" href="#cb10-28" tabindex="-1"></a>        <span class="cf">if</span> op_stack.size() <span class="kw">and</span> op_stack.top() <span class="kw">is</span> function:</span>
<span id="cb10-29"><a aria-hidden="true" href="#cb10-29" tabindex="-1"></a>            out_stack.push(op_stack.pop())</span>
<span id="cb10-30"><a aria-hidden="true" href="#cb10-30" tabindex="-1"></a>        <span class="cf">else</span>:</span>
<span id="cb10-31"><a aria-hidden="true" href="#cb10-31" tabindex="-1"></a>            <span class="co"># Remove last START token, since not needed (not a function)</span></span>
<span id="cb10-32"><a aria-hidden="true" href="#cb10-32" tabindex="-1"></a>            <span class="cf">for</span> i <span class="kw">in</span> <span class="bu">range</span>(<span class="bu">len</span>(out_stack) <span class="op">-</span> <span class="dv">1</span>, <span class="op">-</span><span class="dv">1</span>, <span class="op">-</span><span class="dv">1</span>):</span>
<span id="cb10-33"><a aria-hidden="true" href="#cb10-33" tabindex="-1"></a>                <span class="cf">if</span> out_stack[i] <span class="kw">is</span> function:</span>
<span id="cb10-34"><a aria-hidden="true" href="#cb10-34" tabindex="-1"></a>                    <span class="cf">break</span></span>
<span id="cb10-35"><a aria-hidden="true" href="#cb10-35" tabindex="-1"></a>                <span class="cf">if</span> out_stack[i] <span class="kw">is</span> dummy start token:</span>
<span id="cb10-36"><a aria-hidden="true" href="#cb10-36" tabindex="-1"></a>                    out_stack.pop(i)</span>
<span id="cb10-37"><a aria-hidden="true" href="#cb10-37" tabindex="-1"></a>                    <span class="cf">break</span></span>
<span id="cb10-38"><a aria-hidden="true" href="#cb10-38" tabindex="-1"></a></span>
<span id="cb10-39"><a aria-hidden="true" href="#cb10-39" tabindex="-1"></a>    <span class="cf">elif</span> token <span class="kw">is</span> right ]:</span>
<span id="cb10-40"><a aria-hidden="true" href="#cb10-40" tabindex="-1"></a>        left <span class="op">=</span> _match_right_close(<span class="st">"["</span>)</span>
<span id="cb10-41"><a aria-hidden="true" href="#cb10-41" tabindex="-1"></a>        out_stack.push(left) <span class="co"># Add [ to out stack as vector operator</span></span>
<span id="cb10-42"><a aria-hidden="true" href="#cb10-42" tabindex="-1"></a></span>
<span id="cb10-43"><a aria-hidden="true" href="#cb10-43" tabindex="-1"></a>    <span class="cf">else</span>:</span>
<span id="cb10-44"><a aria-hidden="true" href="#cb10-44" tabindex="-1"></a>        <span class="co"># Unimplemented token, raise error</span></span>
<span id="cb10-45"><a aria-hidden="true" href="#cb10-45" tabindex="-1"></a>        error()</span>
<span id="cb10-46"><a aria-hidden="true" href="#cb10-46" tabindex="-1"></a></span>
<span id="cb10-47"><a aria-hidden="true" href="#cb10-47" tabindex="-1"></a><span class="cf">while</span> op_stack.size()</span>
<span id="cb10-48"><a aria-hidden="true" href="#cb10-48" tabindex="-1"></a>    out_stack.push(op_stack.pop())</span></code></pre></div>
<h3 id="evaluating-the-expression">Evaluating the Expression:</h3>
<p>Now that we have an expression in RPN, we can easily evaluate it as follows:</p>
<div class="sourceCode" id="cb11"><pre class="sourceCode py"><code class="sourceCode python"><span id="cb11-1"><a aria-hidden="true" href="#cb11-1" tabindex="-1"></a>tokens <span class="op">=</span> [...] <span class="co"># RPN tokens</span></span>
<span id="cb11-2"><a aria-hidden="true" href="#cb11-2" tabindex="-1"></a>stack <span class="op">=</span> []</span>
<span id="cb11-3"><a aria-hidden="true" href="#cb11-3" tabindex="-1"></a>stack.push(tokens[<span class="dv">0</span>])</span>
<span id="cb11-4"><a aria-hidden="true" href="#cb11-4" tabindex="-1"></a></span>
<span id="cb11-5"><a aria-hidden="true" href="#cb11-5" tabindex="-1"></a><span class="cf">for</span> token <span class="kw">in</span> tokens:</span>
<span id="cb11-6"><a aria-hidden="true" href="#cb11-6" tabindex="-1"></a>    <span class="cf">if</span> token <span class="kw">is</span> operator:</span>
<span id="cb11-7"><a aria-hidden="true" href="#cb11-7" tabindex="-1"></a>        <span class="co"># Note: this needs to take into account START token for vararg funcs</span></span>
<span id="cb11-8"><a aria-hidden="true" href="#cb11-8" tabindex="-1"></a>        args <span class="op">=</span> pop stack until you get enough args <span class="cf">for</span> operator</span>
<span id="cb11-9"><a aria-hidden="true" href="#cb11-9" tabindex="-1"></a>        stack.push(operator.<span class="bu">eval</span>(args))</span>
<span id="cb11-10"><a aria-hidden="true" href="#cb11-10" tabindex="-1"></a>    <span class="cf">else</span>:</span>
<span id="cb11-11"><a aria-hidden="true" href="#cb11-11" tabindex="-1"></a>stack.push(token)</span>
<span id="cb11-12"><a aria-hidden="true" href="#cb11-12" tabindex="-1"></a></span>
<span id="cb11-13"><a aria-hidden="true" href="#cb11-13" tabindex="-1"></a><span class="co"># If stack is empty indicates missing parentheses or evaluatable expression</span></span>
<span id="cb11-14"><a aria-hidden="true" href="#cb11-14" tabindex="-1"></a><span class="cf">assert</span> stack.size()</span>
<span id="cb11-15"><a aria-hidden="true" href="#cb11-15" tabindex="-1"></a><span class="cf">return</span> stack.top() </span></code></pre></div>
<h3 id="formatter">Formatter:</h3>
<p>Now we can just tidy up the result, ie round numbers to avoid floating errors like <code>3.00000000000004</code>, <code>0.9999999999999</code>, or <code>2 + 9.1e-16j</code>, which should be <code>3, 1, 2</code> respectively.</p>
<p>For imaginary numbers, we can replace <code>1j</code> or <code>1i</code> with just <code>j</code> or <code>i</code> (as an engineer I prefer using <code>j</code>).</p>
<p>For Minecraft formatting (behind a flag or separate command), we also round the result (if the result is real, non-negative, and below 100M) and convert it into <code>XsY</code> and <code>Xsh YsZ</code> formatting. The first is <code>X = number of stacks, Y = remainder</code>, ie <code>66</code> becomes <code>1s2</code>. Stacks are assumed to be always 64. The second is shulkers, stacks, and remainder, ie <code>1794</code> becomes <code>1sh 1s1</code>.</p>
<h3 id="list-of-functions">List of functions:</h3>
<p>See <a class="uri" href="https://github.com/Bowserinator/simple-calc-parser/blob/master/calc/maths.py" rel="noopener noreferrer">https://github.com/Bowserinator/simple-calc-parser/blob/master/calc/maths.py</a></p>`,t="simple-calc-parser",d=!1,o="So our glorious potato admin, jacob1, of the starcatcher MC server runs an IRC bridge. On IRC is a bot called jacobot that has a calculator command, which is very useful for doing math while in…",i=["programming"],c="Simple Calc Parser",h=!0,r='<aside aria-labelledby="toc-title" class="toc"><h2 class="toc__title" id="toc-title">Table of Contents</h2><nav aria-label="Table of Contents" class="toc__nav"><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#steps">Steps:</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#tokenizer">Tokenizer:</a></li><li class="toc__item"><a class="toc__link" href="#parser">Parser:</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#basics">Basics</a></li><li class="toc__item"><a class="toc__link" href="#implementing-functions">Implementing functions:</a></li><li class="toc__item"><a class="toc__link" href="#implementing-vectors-and-vararg-functions">Implementing vectors and vararg functions:</a></li><li class="toc__item"><a class="toc__link" href="#implementing-comma-operator">Implementing Comma Operator</a></li><li class="toc__item"><a class="toc__link" href="#all-together">All together:</a></li></ul></li><li class="toc__item"><a class="toc__link" href="#evaluating-the-expression">Evaluating the Expression:</a></li><li class="toc__item"><a class="toc__link" href="#formatter">Formatter:</a></li><li class="toc__item"><a class="toc__link" href="#list-of-functions">List of functions:</a></li></ul></li></ul></nav></aside>',l=null,u=2258,b={attachments:e,author:a,date:n,draft:!1,html:s,slug:t,story:!1,summary:o,tags:i,title:c,toc:!0,toc_html:r,updated:null,words:2258};export{e as attachments,a as author,n as date,b as default,p as draft,s as html,t as slug,d as story,o as summary,i as tags,c as title,h as toc,r as toc_html,l as updated,u as words};
