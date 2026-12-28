function convertMDToHTML(markdown) {
    let html = markdown

    toReplace = [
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
        {
            regex: /!\[(.*)\]\((.*)\)/mg,
            replace: "<img src=\"$2\" alt=\"$1\">"
        },
        {
            regex: /\[(.*)\]\((.*)\)/mg,
            replace: "<a href=\"$2\>$1</a>"
        }
    ]

    for (let i=0;i<toReplace.length;i++) {
         html = html.replaceAll(toReplace[i].regex, toReplace[i].replace)
    }

    console.log(html)
}

convertMDToHTML(`## HEADER1
## header
![Image](example.com)
[Google](https://www.google.com)`)