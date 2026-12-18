import { tr } from '../i18n'
import React from 'react';

export default function ImdbBadge({ rating, label = tr("Nota IMDb") }) {
  if (!rating) return null;
  const [score, votes, imdbId] = rating.length === 3 ? rating : [rating[0], 0, rating[1]];
  const votesText = votes ? ' ' + tr('din') + ' ' + votes.toLocaleString(tr('ro-RO')) + ' ' + tr('voturi') : '';
  return (
    <a
      className="imdb-badge"
      href={`https://www.imdb.com/title/${imdbId}/`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      title={`${label}: ${score.toFixed(1)}/10${votesText}`}
    >
      <span className="imdb-badge-logo">IMDb</span>
      <span className="imdb-badge-score">★ {score.toFixed(1)}</span>
    </a>
  );
}
