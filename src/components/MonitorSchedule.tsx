import { incisionPhotos, suturePhotos } from '../lib/treatmentInfo';

export default function MonitorSchedule() {
  return (
    <dl className="monitor-schedule">
      <dt>二重埋没法</dt>
      <dd>{suturePhotos}</dd>
      <dt>眉下切開などの切開手術</dt>
      <dd>{incisionPhotos}</dd>
    </dl>
  );
}
