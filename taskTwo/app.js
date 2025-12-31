
const project = {
  "tid": 2085,
  "title": "Technical Project Management",
  "tasks": [
    {
      "task_id": 18882,
      "task_title": "Explore the world of management",
      "assets": [
        {
          "asset_id": 18883,
          "asset_title": "Technical Project Management",
          "asset_description": "Story of Alignment\nScope of Agility\nSpecific Accountable\nStaggering Approach",
          "asset_content": "https://www.youtube.com/embed/TiMRwri1xJ8",
          "asset_type": "display_asset",
          "asset_content_type": "video"
        },
        {
          "asset_id": 18884,
          "asset_title": "Threadbuild",
          "asset_description": "Watch the video and thread build, and jot out key threads while watching that video.",
          "asset_content": "",
          "asset_type": "input_asset",
          "asset_content_type": "threadbuilder"
        },
        {
          "asset_id": 18885,
          "asset_title": "Structure your pointers",
          "asset_description": "Write a 400-500 word article, from your thread. Publish your understanding, and showcase your learning to the entire world.",
          "asset_content": "",
          "asset_type": "input_asset",
          "asset_content_type": "article"
        }
      ]
    }
  ]
};

// Select the task (first task for this page)
const task = project.tasks[0];

// Render task title
document.getElementById('task-title').innerText = task.task_title;

// Reusable function to create asset container
function createAssetContainer(asset) {
  const div = document.createElement('div');
  div.classList.add('asset-container');

  // Asset title
  const title = document.createElement('div');
  title.classList.add('asset-title');
  title.innerText = asset.asset_title;
  div.appendChild(title);

  // Asset description
  const desc = document.createElement('div');
  desc.classList.add('asset-description');
  desc.innerText = asset.asset_description;
  div.appendChild(desc);

  // Render content based on type
  if (asset.asset_content_type === "video" && asset.asset_content) {
    const iframe = document.createElement('iframe');
    iframe.src = asset.asset_content;
    div.appendChild(iframe);
  } else if (asset.asset_content_type === "threadbuilder" || asset.asset_content_type === "article") {
    const textarea = document.createElement('textarea');
    textarea.placeholder = `Write your ${asset.asset_content_type} here...`;
    textarea.rows = asset.asset_content_type === "article" ? 10 : 5;
    div.appendChild(textarea);
  }

  return div;
}

// Render all assets
const assetsContainer = document.getElementById('assets-container');
task.assets.forEach(asset => {
  const assetDiv = createAssetContainer(asset);
  assetsContainer.appendChild(assetDiv);
});
