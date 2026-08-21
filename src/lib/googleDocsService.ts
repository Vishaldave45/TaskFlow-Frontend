export interface GoogleDocSummary {
  id: string;
  name: string;
  webViewLink?: string;
  iconLink?: string;
  modifiedTime?: string;
  createdTime?: string;
  owners?: Array<{ displayName: string; emailAddress: string }>;
}

export interface GoogleDocDetail {
  documentId: string;
  title: string;
  revisionId?: string;
  bodyText: string;
  rawDoc?: any;
}

export async function listGoogleDocs(accessToken: string): Promise<GoogleDocSummary[]> {
  const query = encodeURIComponent("mimeType='application/vnd.google-apps.document' and trashed=false");
  const fields = encodeURIComponent('files(id,name,webViewLink,iconLink,modifiedTime,createdTime,owners)');
  const url = `https://www.googleapis.com/drive/v3/files?q=${query}&fields=${fields}&orderBy=modifiedTime%20desc&pageSize=20`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `Failed to fetch Google Docs (${res.status})`);
  }

  const data = await res.json();
  return data.files || [];
}

export async function getGoogleDoc(docId: string, accessToken: string): Promise<GoogleDocDetail> {
  const url = `https://docs.googleapis.com/v1/documents/${docId}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `Failed to load document (${res.status})`);
  }

  const doc = await res.json();
  let extractedText = '';

  if (doc.body?.content) {
    for (const elem of doc.body.content) {
      if (elem.paragraph?.elements) {
        for (const pElem of elem.paragraph.elements) {
          if (pElem.textRun?.content) {
            extractedText += pElem.textRun.content;
          }
        }
      }
    }
  }

  return {
    documentId: doc.documentId,
    title: doc.title || 'Untitled Document',
    revisionId: doc.revisionId,
    bodyText: extractedText.trim(),
    rawDoc: doc,
  };
}

export async function createGoogleDoc(
  title: string,
  initialContent: string,
  accessToken: string
): Promise<GoogleDocSummary> {
  // Step 1: Create empty document
  const createRes = await fetch('https://docs.googleapis.com/v1/documents', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title }),
  });

  if (!createRes.ok) {
    const err = await createRes.json().catch(() => ({}));
    throw new Error(err.error?.message || `Failed to create document (${createRes.status})`);
  }

  const doc = await createRes.json();

  // Step 2: Insert initial text if provided
  if (initialContent && initialContent.trim()) {
    try {
      await fetch(`https://docs.googleapis.com/v1/documents/${doc.documentId}:batchUpdate`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          requests: [
            {
              insertText: {
                location: { index: 1 },
                text: `${initialContent}\n\n[Created via TaskFlow Suite Architecture]\n`,
              },
            },
          ],
        }),
      });
    } catch (e) {
      console.warn('Failed to insert initial content into new Google Doc', e);
    }
  }

  return {
    id: doc.documentId,
    name: doc.title,
    webViewLink: `https://docs.google.com/document/d/${doc.documentId}/edit`,
    modifiedTime: new Date().toISOString(),
  };
}

export async function appendGoogleDoc(
  docId: string,
  textToAppend: string,
  docEndIndex: number,
  accessToken: string
): Promise<void> {
  const url = `https://docs.googleapis.com/v1/documents/${docId}:batchUpdate`;
  const insertIndex = Math.max(1, docEndIndex - 1);

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      requests: [
        {
          insertText: {
            location: { index: insertIndex },
            text: `\n\n--- Engineering Update (${new Date().toLocaleTimeString()}) ---\n${textToAppend}\n`,
          },
        },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `Failed to append to document (${res.status})`);
  }
}
