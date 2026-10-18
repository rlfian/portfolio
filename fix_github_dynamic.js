const fs = require("fs");
const file = "src/components/ui/github-showcase.tsx";
let content = fs.readFileSync(file, "utf8");

// 1. Add state for dynamic repos
content = content.replace(
  "const [isExpanded, setIsExpanded] = useState(false);",
  `const [isExpanded, setIsExpanded] = useState(false);\n  const [dynamicRepos, setDynamicRepos] = useState(PINNED_REPOS);`
);

// 2. Add repo updating logic inside the fetch
const fetchLogic = `const validRepos = Array.isArray(reposData) ? reposData : [];`;
const replaceFetchLogic = `const validRepos = Array.isArray(reposData) ? reposData : [];
        
        // Dynamically set user repos
        if (validRepos.length > 0) {
          const topRepos = [...validRepos]
            .sort((a, b) => b.stargazers_count - a.stargazers_count)
            .slice(0, 6)
            .map(r => ({
              name: r.name,
              desc: r.description || "Repository by " + GITHUB_USER,
              stars: r.stargazers_count,
              forks: r.forks_count,
              lang: r.language || "Code",
              url: r.html_url
            }));
          if (topRepos.length > 0) {
            setDynamicRepos(topRepos);
          }
        }`;
content = content.replace(fetchLogic, replaceFetchLogic);

// 3. Update the references of PINNED_REPOS to dynamicRepos
content = content.replace(/PINNED_REPOS\.length/g, "dynamicRepos.length");
content = content.replace(/PINNED_REPOS\[pinnedIndex\]/g, "dynamicRepos[pinnedIndex]");
content = content.replace(/\{PINNED_REPOS\.map/g, "{dynamicRepos.map");

fs.writeFileSync(file, content);
console.log("Updated to dynamic repos");

