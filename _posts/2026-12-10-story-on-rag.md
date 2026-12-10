---
title: RAG Without the Headache
date: 2026-12-10 10:00:00 +1100
categories: [AI]
tags: [agents, embeddings]
description: A good lawyer checks the files before giving advice, and RAG teaches AI to do the same. Here's how it works, explained through one simple story.
---

# What Jahangir (the Lawyer) can teach us about RAG

## A story about Jahangir

Jahangir is a lawyer in a small chamber in the city. He's been practicing for about fifteen years. Before that, he spent years in law school reading book after book. Contracts, property law, family law, old court cases, all of it.

So you could say Jahangir knows a lot. Ask him a general legal question over tea and he'll answer it without blinking.

One afternoon, a young man named Hamzha walks into his chamber looking worried. He's been renting a flat for three years. Last month he moved out, and the landlord is refusing to give back his advance money. Hamzha wants to know if he can get it back.

Now, Jahangir has probably seen a hundred cases like this. He could easily say, "Yes, you'll get it back, don't worry," and send Hamzha home.

But he doesn't.

He asks Hamzha to leave a copy of his rental agreement and come back the next day. Then he calls his junior, Nazmul, and says, "Find me the latest tenancy rules, and bring any old cases where a landlord kept the advance money."

Nazmul goes into the back room, where the chamber keeps its books and files. He doesn't search through every single shelf. He knows the room well. Everything about house rent and landlords is kept together in one corner, so he goes straight there and comes back with a small pile: the current rules, a couple of similar old cases, and some notes Jahangir wrote on a case a few years ago.

That evening, Jahangir sits with the pile. He reads Hamzha's agreement, checks what the current rules say, and looks at how the old cases turned out. He also searches online for any recent judgments on similar cases, including ones from courts in other countries, just to make sure he isn't missing something new. When Hamzha comes back the next day, Jahangir gives him clear advice. He even points to the exact line in the agreement that helps Hamzha's case.

That's the whole story. Nothing dramatic. Just a good lawyer doing his job properly.

But there's something worth noticing in it.

## Why didn't Jahangir just answer from memory?

He knew enough to give an answer on the spot. So why bother going back to the books?

Because answering from memory alone has a few hidden risks.

First, rules change. What Jahangir learned years ago might not be exactly what the law says today.

Second, he hadn't seen Hamzha's agreement yet. No textbook in the world has that piece of paper. Maybe there was a special clause in it that changed everything.

And third, the scariest one: if he had answered from memory, he might have *sounded* completely sure while being slightly wrong. Clients trust a confident lawyer. A confident wrong answer can do real damage.

Keep those three risks in mind, because now we're finally going to talk about AI.

## So what does this have to do with AI?

Tools like ChatGPT, Claude and the rest have "studied" an enormous amount of text, kind of like Jahangir in law school, only much, much more. That's why they can chat about almost anything.

But they have the same three weak spots.

Their knowledge stops at a certain point in time, so they don't know about anything that happened after that. They've never seen your private information, like your company's HR policy, your shop's price list or your school's notice. And when they don't know something, they sometimes just fill the gap with a confident-sounding guess. People in tech call this "hallucination." I just call it making stuff up.

**RAG is basically the fix for this.** It makes the AI behave like Jahangir did: check the right documents first, then answer.

The name stands for *Retrieval-Augmented Generation*, which sounds scary but is really just three plain steps:

- **Retrieval** means finding the useful information.
- **Augmented** means placing that information right next to the question.
- **Generation** means writing the answer using that information.

Find it, put it in front of you, then answer. That's it. That's RAG.

The AI's "education" still matters, by the way. Just like Jahangir's years of study are what let him make sense of the files Nazmul brought, the AI's training is what lets it read the documents and explain them in a way you can understand. RAG doesn't replace what it knows. It just makes sure it's looking at the right papers before it speaks.

Now, there was one quiet hero in the story we haven't talked about yet: Nazmul, and the way that back room was organized. That's where the next two ideas come in.

## Embeddings: knowing what something is *about*

Think about how Nazmul found the right files so fast.

He didn't look for the exact words "advance money." If he had, he might have missed an old case where the file said "security deposit" instead, or one that said "the owner refused to return the money." Different words, same problem.

Nazmul understood what each file was *about*. That's why all the landlord-and-rent stuff sat together in one corner, and divorce cases or company matters sat somewhere else entirely.

Computers used to be bad at this. Old-style search only matched exact words. Type "advance money" and you'd only get files that literally contained "advance money."

An **embedding** is how a computer learns to do what Nazmul does naturally.

Here's the simplest way I can put it. Imagine a giant map where every sentence gets its own spot. Sentences that mean similar things get spots close to each other, and sentences that mean different things land far apart. So "my landlord won't return my advance" and "the house owner kept my security deposit" end up as close neighbors on this map, even though they share hardly any words. Meanwhile, "how to register a new business" lands way off on the other side.

The embedding is just that spot, that address on the map of meaning. The computer works it out by itself by reading the text and figuring out roughly what it's about.

## Vector database: the well-organized back room

Now, if every piece of text has an address on this map, you need somewhere to keep all of them, and a quick way to find the ones you need.

That's the **vector database**. It's the computer version of the chamber's back room.

Before anyone asks anything, all your documents get cut into small pieces, roughly a paragraph each. Every piece gets its address on the meaning map, and they're all stored in the vector database, neatly arranged by meaning.

Then when someone asks a question, the question also gets an address on the same map. The vector database simply looks around that spot and grabs the pieces sitting closest to it. Those are the pieces most likely to help answer the question.

Picture walking into Nazmul's back room and he says, "Oh, that kind of problem? Third shelf, left side." Now imagine he can do that across millions of pages in less than a second. That's a vector database.

So which vector databases do people actually use? Here are a few names you'll hear a lot. **Pinecone** is a fully managed cloud service, so you don't have to run anything yourself. **Weaviate**, **Qdrant** and **Milvus** are open-source, which means you can run them on your own servers or use their cloud versions. **Chroma** is lightweight and popular for small projects and quick experiments. And if your company already uses PostgreSQL, there's **pgvector**, an add-on that lets a regular Postgres database store vectors too.

Some familiar tools have joined in as well. **Elasticsearch**, **OpenSearch** and **MongoDB Atlas** all support vector search now. You'll also see **FAISS** from Meta mentioned everywhere. Strictly speaking it's a library rather than a full database, but it does the same "find the nearest ones" job.


## Putting the whole thing together (with the real engineering words)

Let's run Hamzha's question through an AI that uses RAG. This time I'll add the names engineers actually use for each step. That way, the next time you hear them in a meeting, you'll know exactly which part of the story they're talking about.

### Step 1: Getting the library ready

All of this happens long before Hamzha walks in. Engineers call this stage **ingestion** or **indexing**.

First, all the useful documents are collected: tenancy rules, past cases, rental agreements. That's called **data loading**.

Then the documents are cut into small pieces. This is called **chunking**, and each piece is a **chunk**. Why bother? Because handing the AI a whole 300-page law book is like Nazmul dumping the entire shelf on Jahangir's desk. You only want the paragraphs that matter. The chunks usually overlap a little, so an idea that gets split across two pieces isn't lost. Engineers call this **chunk overlap**. Think of Nazmul photocopying a page plus the first few lines of the next one, just in case.

Next, each chunk gets its address on the meaning map. A special AI called an **embedding model** does this job. Some well-known ones are OpenAI's text-embedding models, Cohere Embed, and open-source ones like BGE and Sentence Transformers. The address it produces is a long list of numbers, called a **vector**. That's where the name "vector database" comes from.

Finally, each vector is saved in the vector database along with its original text and some extra details, like the document's name, date or country. Those extra details are called **metadata**.

### Step 2: Hamzha asks his question

Hamzha types: *"My landlord won't give back my advance money. What can I do?"*

His question (engineers call it the **query**) is turned into a vector by the **same embedding model**. It has to be the same one. Two different models would be like two different maps, and the addresses wouldn't match.

### Step 3: Finding the right pieces (retrieval)

Now the system looks for the chunks closest in meaning to the question. This is called **vector search** or **semantic search**. "Closeness" is usually measured with something called **cosine similarity**. Simply put, it checks how much two vectors "point in the same direction." The system then keeps the best few results. If it keeps the top 5, engineers say **top-k** with k = 5.

With millions of chunks, comparing the question against every single one would be far too slow. So vector databases use clever shortcuts called **Approximate Nearest Neighbor (ANN)** search. They give up a tiny bit of accuracy to gain a lot of speed. A few popular ANN algorithms:

- **HNSW** (Hierarchical Navigable Small World): it works like a system of signposts. It takes big jumps across the map first, then smaller and smaller steps until it reaches the closest neighbors. It's the most widely used one today.
- **IVF** (Inverted File Index): it groups similar vectors into clusters first, then searches only the clusters nearest the question. It's like Nazmul going to the right room before looking for the right shelf.
- **PQ** (Product Quantization): it squeezes vectors into a smaller size to save memory, a bit like keeping short summaries of each file instead of the full thing. It's often combined with IVF.

But meaning-based search alone isn't perfect. Say Hamzha's agreement mentions a specific section number, or Jahangir wants one exact case by name. In those moments the exact words matter. Old-school **keyword search** still shines here, and its most popular algorithm is **BM25** (an improved version of an older method called TF-IDF).

So most real-world systems use both together. This is called **hybrid search**. The system runs a keyword search and a vector search at the same time, then merges the two result lists. A common way to merge them is **Reciprocal Rank Fusion (RRF)**, which gives a higher spot to anything that ranks well in both lists.

That's exactly what Nazmul does in the back room. He goes to the landlord-and-rent corner because he understands the topic, and he also checks the index for the exact section number. Meaning plus exact words, together.

Many systems add one more step called **reranking**. A second, more careful model, called a **reranker** (often a type known as a **cross-encoder**), reads each shortlisted chunk next to the question and reorders them by how useful they really are. Cohere Rerank and the open-source BGE Reranker are popular choices. It's Jahangir quickly flipping through Nazmul's pile and putting the most useful files on top.

And remember Jahangir's online search for recent judgments from other countries? Some RAG systems do the same. Along with their own vector database, they pull in fresh results from a **web search**, so the answer can include things that happened recently.

### Step 4: Putting the papers on the desk (augmentation)

The chosen chunks and Hamzha's question are combined into one set of instructions for the AI. That's called the **prompt**, and this step is often called **prompt augmentation** or **context injection**. The prompt usually says something like, "Answer only using these documents, and say so if the answer isn't in them."

There's a limit to how much text an AI can read at once, and that limit is called its **context window**. It's one more reason chunking matters. Jahangir's desk can only hold so many files.

### Step 5: Writing the answer (generation)

Finally, the AI reads everything and writes the answer. The AI itself is called an **LLM** (Large Language Model). GPT, Claude, Gemini and Llama are all examples.

Because the answer is based on the documents it was given, engineers say the answer is **grounded**. And when the AI points to exactly where each point came from, like "Clause 7 of your rental agreement," that's called **citations** or **source attribution**.

Same thing Jahangir did. The AI just does it in seconds.

## The one thing to remember

If you forget everything else, remember this.

Jahangir knew a lot, but he still opened the files before giving advice. That habit of checking the actual documents before answering is what made his advice trustworthy.

RAG teaches AI that same habit.

So the next time someone in a meeting says, "We're building a RAG system," you can nod along and honestly know what they mean: they're teaching the AI to be a bit more like Jahangir.

## The full RAG pipeline in one picture

Here's everything we talked about, in one diagram. The top part happens once, ahead of time. The bottom part happens every time someone asks a question.

```mermaid
flowchart TD
    subgraph PREP["Step 1: Getting the library ready - ingestion"]
        A["Documents<br/>laws, past cases, agreements"] --> B["Chunking<br/>cut into small pieces"]
        B --> C["Embedding model<br/>each chunk becomes a vector"]
        C --> D[("Vector database<br/>vectors + text + metadata<br/>indexed with HNSW / IVF")]
    end

    subgraph ASK["Steps 2 to 5: Answering a question"]
        Q["User question<br/>the query"] --> E["Same embedding model<br/>question becomes a vector"]
        E --> F["Hybrid search<br/>vector search + BM25 keyword search<br/>merged with RRF"]
        D --> F
        W["Web search<br/>optional, for fresh info"] -.-> F
        F --> G["Reranker<br/>picks the top-k most useful chunks"]
        G --> H["Prompt<br/>question + chosen chunks"]
        H --> I["LLM<br/>GPT, Claude, Gemini, Llama..."]
        I --> J["Grounded answer<br/>with citations"]
    end
```

And here's the same thing in Jahangir's world:

> - **Documents** = the chamber's books and files
> - **Chunking** = photocopying just the useful pages
> - **Embedding** = labeling each page by what it's about
> - **Vector database** = the well-organized back room
> - **Hybrid search** = Nazmul searching by topic *and* by exact section number
> - **Reranking** = Jahangir putting the most useful files on top
> - **LLM** = Jahangir reading everything and giving advice
