import styled from 'styled-components';
import coldWaterIcon from './hvs1.svg';
import hotWaterIcon from './gvs1.svg';
import heatIcon from './teplo1.svg';
import electricIcon from './el1.svg';

const IconWrap = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin-right: 8px;

  img {
    display: block;
  }
`;

const ICON_BY_TYPE: Record<string, string> = {
  ColdWaterAreaMeter: coldWaterIcon,
  HotWaterAreaMeter: hotWaterIcon,
  HeatAreaMeter: heatIcon,
  ElectricAreaMeter: electricIcon,
};

interface MeterTypeIconProps {
  meterType: string;
}

export function MeterTypeIcon({ meterType }: MeterTypeIconProps) {
  const icon = ICON_BY_TYPE[meterType];

  return (
    <IconWrap aria-hidden>
      {icon ? (
        <img src={icon} width={16} height={16} alt="" />
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#9e9e9e">
          <circle cx="12" cy="12" r="8" />
        </svg>
      )}
    </IconWrap>
  );
}
