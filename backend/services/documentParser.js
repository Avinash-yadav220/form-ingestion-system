const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
class DocumentParser {
  async parseDocument(buffer, fileType) {
    switch (fileType.toLowerCase()) {
      case '.pdf': return await this.parsePDF(buffer);
      case '.docx': return await this.parseDOCX(buffer);
      case '.doc': return await this.parseDOCX(buffer);
      default: throw new Error('Unsupported type');
    }
  }
  async parsePDF(buffer) {
    const data = await pdfParse(buffer);
    return this.extractFormStructure(data.text);
  }
  async parseDOCX(buffer) {
    const result = await mammoth.extractRawText({ buffer });
    return this.extractFormStructure(result.value);
  }
  extractFormStructure(text) {
    const formStructure = { title: this.extractTitle(text), sections: [], fields: [] };
    const lines = text.split('\n').filter(l => l.trim().length > 0);
    let currentSection = null;
    lines.forEach((line) => {
      if (this.isSectionHeader(line)) {
        if (currentSection && currentSection.fields.length > 0) formStructure.sections.push(currentSection);
        currentSection = { title: line.trim(), fields: [] };
      } else if (this.isFormField(line)) {
        const field = { id: line.substring(0, 10), label: line, type: 'text' };
        if (currentSection) currentSection.fields.push(field);
        else formStructure.fields.push(field);
      }
    });
    if (currentSection && currentSection.fields.length > 0) formStructure.sections.push(currentSection);
    return formStructure;
  }
  extractTitle(text) {
    const lines = text.split('\n').filter(l => l.trim().length > 0);
    return lines.length > 0 ? lines[0].trim() : 'Untitled';
  }
  isSectionHeader(line) {
    return /^[A-Z][A-Z\s]+:?$/.test(line.trim());
  }
  isFormField(line) {
    return /\?$/.test(line) || /yes.*no/i.test(line);
  }
}
module.exports = new DocumentParser();












// const pdfParse = require('pdf-parse');
// const mammoth = require('mammoth');

// class DocumentParser {
//   async parseDocument(buffer, fileType) {
//     switch (fileType.toLowerCase()) {
//       case '.pdf':
//         return await this.parsePDF(buffer);
//       case '.docx':
//         return await this.parseDOCX(buffer);
//       case '.doc':
//         return await this.parseDOCX(buffer);
//       default:
//         throw new Error('Unsupported file type');
//     }
//   }

//   async parsePDF(buffer) {
//     const data = await pdfParse(buffer);
//     return this.extractFormStructure(data.text);
//   }

//   async parseDOCX(buffer) {
//     const result = await mammoth.extractRawText({ buffer });
//     return this.extractFormStructure(result.value);
//   }

//   extractFormStructure(text) {
//     const formStructure = {
//       title: this.extractTitle(text),
//       sections: [],
//       fields: []
//     };

//     const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);

//     let fieldCounter = 1;
//     lines.forEach(line => {
//       if (this.isFormField(line)) {
//         const field = this.parseField(line, fieldCounter++);
//         formStructure.fields.push(field);
//       }
//     });

//     return formStructure;
//   }

//   extractTitle(text) {
//     const lines = text.split('\n').filter(line => line.trim().length > 0);
//     if (lines.length > 0) return lines[0].trim();
//     return 'Untitled Form';
//   }

//   isFormField(line) {
//     // Look for questions, checkboxes, blanks
//     return (
//       /\?$/.test(line) ||          // ends with a ?
//       /\[ *\]/.test(line) ||       // [ ] present
//       /_{3,}/.test(line)           // underscores present
//     );
//   }

//   parseField(line, index) {
//     // Generates { id: 'field_1', label: line, type: ... }
//     let type = 'text';
//     if (/\[ *\]/.test(line)) {
//       type = 'checkbox';
//     } else if (/_+/.test(line)) {
//       type = 'text';
//     } else if (/\?$/.test(line) || line.length > 80) {
//       type = 'textarea';
//     }

//     return {
//       id: `field_${index}`,
//       label: line,
//       type
//     };
//   }
// }

// module.exports = new DocumentParser();
