function convertMDToHTML(markdown) {
    let html = markdown

    const toReplace = [
        // BOLD, ITALICS
        {
            regex: /\*\*(.*?)\*\*/mg,
            replace: "<strong>$1</strong>"
        },
        {
            regex: /__(.*?)__/mg,
            replace: "<strong>$1</strong>"
        },
        {
            regex: /\*(.*?)\*/mg,
            replace: "<em>$1</em>"
        },
        {
            regex: /_(.*?)_/mg,
            replace: "<em>$1</em>"
        },
        // HEADINGS
        {
            regex: /^\s*###### (.*)/mg,
            replace: "<h6>$1</h6>"
        },
        {
            regex: /^\s*##### (.*)/mg,
            replace: "<h5>$1</h5>"
        },
        {
            regex: /^\s*#### (.*)/mg,
            replace: "<h4>$1</h4>"
        },
        {
            regex: /^\s*### (.*)/mg,
            replace: "<h3>$1</h3>"
        },
        {
            regex: /^\s*## (.*)/mg,
            replace: "<h2>$1</h2>"
        },
        {
            regex: /^\s*# (.*)/mg,
            replace: "<h1>$1</h1>"
        },
        // LINKS AND IMGS
        {
            regex: /!\[(.*)\]\((.*)\)/mg,
            replace: "<img src=\"$2\" alt=\"$1\">"
        },
        {
            regex: /\[(.*)\]\((.*)\)/mg,
            replace: "<a href=\"$2\">$1</a>"
        },
        
        // BLOCKQUOTES
        {
            regex: /^> (.*)/mg,
            replace: "<blockquote>$1</blockquote>"
        },
        // DIVIDERS
        {
            regex: /-{3,}/mg,
            replace: "<hr>"
        }
    ]

    for (let i=0;i<toReplace.length;i++) {
         html = html.replaceAll(toReplace[i].regex, toReplace[i].replace)
    }

    console.log(html)
}

convertMDToHTML(`**bold** the **bold**
---`)