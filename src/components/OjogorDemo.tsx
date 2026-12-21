"use client";

import Link from "next/link";
import { ArrowUpRight, Play, X } from "lucide-react";
import { useState, type RefObject } from "react";

const examples = ["Greeting", "Add", "Count"] as const;
const digits = "০১২৩৪৫৬৭৮৯";

function bangla(value: number) {
  return String(value).replace(/[0-9]/g, (digit) => digits[Number(digit)]);
}

function readNumber(value: string) {
  return Number(value.replace(/[০-৯]/g, (digit) => String(digits.indexOf(digit))));
}

export default function OjogorDemo({ ref }: { ref: RefObject<HTMLDialogElement | null> }) {
  const [example, setExample] = useState<typeof examples[number]>("Greeting");
  const [output, setOutput] = useState("");

  return (
    <dialog
      className="ojogor-demo"
      ref={ref}
      aria-labelledby="demo-heading"
      onClick={(event) => {
        if (event.target === event.currentTarget) ref.current?.close();
      }}
    >
      <div className="demo-inner">
        <div className="demo-heading">
          <h2 id="demo-heading">Try Ojogor <span lang="bn">অজগর</span></h2>
          <button className="icon-button" type="button" aria-label="Close demo" onClick={() => ref.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <p>
          {example === "Greeting" && "Type your name in the highlighted box and press Run."}
          {example === "Add" && "Add two numbers from 0 to 999. Try Bangla or English digits."}
          {example === "Count" && "Choose a number from 1 to 9 and run the loop."}
        </p>
        <div className="demo-examples" role="group" aria-label="Choose an example">
          {examples.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === example}
              onClick={() => {
                setExample(name);
                setOutput("");
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <form
          key={example}
          onChange={() => setOutput("")}
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            if (example === "Greeting") {
              setOutput(`হ্যালো, ${data.get("name")}!`);
            } else if (example === "Add") {
              const first = readNumber(String(data.get("a")));
              const second = readNumber(String(data.get("b")));
              setOutput(bangla(first + second));
            } else {
              const count = readNumber(String(data.get("count")));
              setOutput(Array.from({ length: count }, (_, index) => bangla(index + 1)).join("\n"));
            }
          }}
        >
          <div className="demo-code" lang="bn">
            {example === "Greeting" && (
              <>
                নাম = &quot;<input
                  name="name"
                  aria-label="Your name"
                  defaultValue="Ratul"
                  required
                  maxLength={24}
                  pattern={String.raw`(?=.*\S)[^"\\]+`}
                  title="Enter a name without double quotes or backslashes."
                />&quot;<br />
                <b>দেখাও</b> &quot;হ্যালো, &quot; + নাম + &quot;!&quot;
              </>
            )}
            {example === "Add" && (
              <>
                আম = <input name="a" aria-label="First number" defaultValue="৫" inputMode="numeric" required pattern="[০-৯0-9]{1,3}" maxLength={3} />{" + "}
                <input name="b" aria-label="Second number" defaultValue="৩" inputMode="numeric" required pattern="[০-৯0-9]{1,3}" maxLength={3} /><br />
                <b>দেখাও</b> আম
              </>
            )}
            {example === "Count" && (
              <>
                সংখ্যা = ১<br />
                <b>যতক্ষণ</b> (সংখ্যা &lt;= <input
                  name="count"
                  aria-label="Count to, from 1 to 9"
                  defaultValue="৫"
                  inputMode="numeric"
                  required
                  pattern="[১-৯1-9]"
                  maxLength={1}
                />) {"{"}<br />
                <span><b>দেখাও</b> সংখ্যা</span><br />
                <span>সংখ্যা = সংখ্যা + ১</span><br />
                {"}"}
              </>
            )}
          </div>
          <div className="demo-actions">
            <button type="submit"><Play size={15} fill="currentColor" aria-hidden="true" /> Run</button>
            <Link href="/projects/ojogor/" prefetch={false}>
              About Ojogor <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <output aria-label="Output" lang={output ? "bn" : "en"}>{output || "Output"}</output>
        </form>
      </div>
    </dialog>
  );
}
