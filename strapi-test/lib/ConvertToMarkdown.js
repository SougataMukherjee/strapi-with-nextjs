export const convertToMarkdown = (richTextData) => {
  if (!richTextData || !Array.isArray(richTextData)) return '';
  
  let markdown = '';
  
  richTextData.forEach(item => {
    switch (item.type) {
      case 'paragraph':
        markdown += item.children.map(child => {
          if (child.type === 'text') {
            let text = child.text;
            if (child.bold) text = `**${text}**`;
            if (child.italic) text = `*${text}*`;
            if (child.underline) text = `<u>${text}</u>`;
            if (child.code) text = `\`${text}\``;
            return text;
          }
          return '';
        }).join('') + '\n\n';
        break;
        
      case 'heading':
        const level = item.level || 1;
        const headingText = item.children.map(child => child.text).join('');
        markdown += `${'#'.repeat(level)} ${headingText}\n\n`;
        break;
        
      case 'list':
        const listItems = item.children.map((listItem, index) => {
          const listText = listItem.children.map(child => {
            if (child.type === 'text') {
              let text = child.text;
              if (child.bold) text = `**${text}**`;
              if (child.italic) text = `*${text}*`;
              return text;
            }
            return '';
          }).join('');
          
          return item.format === 'ordered' ? `${index + 1}. ${listText}` : `- ${listText}`;
        }).join('\n');
        
        markdown += `${listItems}\n\n`;
        break;
        
      case 'image':
        markdown += `![${item.alt || ''}](${item.url})\n\n`;
        break;
        
      default:
        markdown += item.children?.map(child => child.text).join('') + '\n\n';
    }
  });
  
  return markdown;
};