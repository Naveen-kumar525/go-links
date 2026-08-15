import { useState } from "react";
import { API_BASE_URL, deleteLink } from "../api";
import { Link } from "../types";

interface LinkTableProps {
  links: Link[];
  onLinkDeleted: () => void;
}

function LinkTable({ links, onLinkDeleted }: LinkTableProps) {
  const [deletingSlug, setDeletingSlug] = useState("");
  const [error, setError] = useState("");

  if (links.length === 0) {
    return <p>No shortcuts have been created yet.</p>;
  }

  async function handleDelete(slug: string) {
    setError("");
    setDeletingSlug(slug);

    try {
      await deleteLink(slug);
      onLinkDeleted();
    } catch (err: any) {
      if (err.response?.status === 404) {
        setError("Shortcut not found.");
      } else {
        setError("Failed to delete shortcut.");
      }
    } finally {
      setDeletingSlug("");
    }
  }

  return (
    <section>
      <h2>Existing Go Links</h2>

      {error && <p>{error}</p>}

      <table>
        <thead>
          <tr>
            <th>Shortcut</th>
            <th>Destination URL</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {links.map((link) => (
            <tr key={link.id}>
              <td>{link.slug}</td>

              <td>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.url}
                </a>
              </td>

              <td>
                <a
                  href={`${API_BASE_URL}/go/${link.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open
                </a>
                {" "}
                <button
                  type="button"
                  onClick={() => handleDelete(link.slug)}
                  disabled={deletingSlug === link.slug}
                >
                  {deletingSlug === link.slug ? "Deleting..." : "Delete"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default LinkTable;
